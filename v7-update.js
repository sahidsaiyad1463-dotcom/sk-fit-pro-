/* SK FIT PRO V7.0 — Lens sharing, strict muscle targets, editable calendar, step tracker
   Additive update. Does not clear or replace existing SK FIT PRO storage. */
(()=>{'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??f}catch(e){return f}};
const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const KEY='skfitpro_v1', MULTI='skfitpro_v5_addon', STEP='skfitpro_v7_steps';
const targetMap={};
const catalog=[
 ['Biceps','Long Head',['Incline Dumbbell Curl','Bayesian Cable Curl','Narrow-Grip Barbell Curl','Behind-the-Body Cable Curl','Drag Curl','Close-Grip EZ-Bar Curl','Incline Hammer Curl','Single-Arm Bayesian Curl','Dumbbell Supinating Curl','Cable Curl Behind Torso']],
 ['Biceps','Short Head',['Wide-Grip Barbell Curl','Preacher Curl','Spider Curl','Concentration Curl','Wide-Grip EZ-Bar Curl','Machine Preacher Curl','Wide-Grip Cable Curl','Seated Alternating Curl','High Cable Curl','Supported Dumbbell Curl']],
 ['Triceps','Long Head',['Overhead Cable Extension','Seated Overhead Dumbbell Extension','EZ-Bar Skull Crusher','Incline Skull Crusher','Single-Arm Overhead Cable Extension','Dumbbell French Press','Rope Overhead Extension','Lying Dumbbell Extension','Cross-Body Cable Extension','PJR Pullover']],
 ['Triceps','Lateral Head',['Rope Pushdown','Straight-Bar Pushdown','Reverse-Grip Pushdown','Cable Kickback','V-Bar Pushdown','Machine Dip','Single-Arm Cable Pushdown','Band Pushdown','Cable Pressdown','Triceps Pressdown']],
 ['Triceps','Medial Head',['Reverse-Grip Cable Pushdown','Underhand Single-Arm Pushdown','Reverse-Grip EZ Pushdown','Close-Grip Push-up','Close-Grip Floor Press','Single-Arm Reverse Pushdown','Band Reverse Pushdown','Light Cable Pressdown','JM Press','Diamond Push-up']]
];
catalog.forEach(([g,p,a])=>a.forEach(n=>targetMap[n.toLowerCase()]={group:g,part:p}));
const aliases=[
 ['Incline Barbell Bench Press','Upper Chest'],['Incline Dumbbell Press','Upper Chest'],['Low-to-High Cable Fly','Upper Chest'],['Flat Barbell Bench Press','Middle Chest'],['Flat Dumbbell Bench Press','Middle Chest'],['Chest Dip (Forward Lean)','Lower Chest'],
 ['Wide-Grip Lat Pulldown','Lats / Width'],['Neutral-Grip Lat Pulldown','Lats / Width'],['Pull-up','Lats / Width'],['Seated Cable Row','Upper Back / Rhomboids'],['Chest-Supported Row','Upper Back / Rhomboids'],
 ['Dumbbell Lateral Raise','Side Deltoid'],['Cable Lateral Raise','Side Deltoid'],['Reverse Pec Deck','Rear Deltoid'],['Face Pull','Rear Deltoid'],
 ['Barbell Back Squat','Quadriceps'],['Leg Extension','Quadriceps'],['Seated Leg Curl','Hamstrings'],['Romanian Deadlift','Hamstrings / Glutes'],['Standing Calf Raise','Calves'],
 ['Cable Crunch','Upper Abs'],['Hanging Knee Raise','Lower Abs'],['Side Plank','Obliques / Side Core']
];
aliases.forEach(([n,p])=>targetMap[n.toLowerCase()]={group:'',part:p});
function targetFor(name,selected){
 const exact=targetMap[String(name||'').trim().toLowerCase()];
 if(exact)return exact.part;
 if(selected)return selected;
 const n=String(name||'').toLowerCase();
 if(/triceps|pushdown|skull crusher|overhead.*extension|french press|jm press|diamond push/.test(n))return 'Triceps';
 if(/biceps|curl/.test(n))return 'Biceps (verify exact head)';
 return 'Not tagged — choose target';
}
function addStyle(){if($('v7style'))return;const s=document.createElement('style');s.id='v7style';s.textContent=`
.v7box{background:#1b1d22;border:1px solid #41444c;border-radius:15px;padding:13px;margin:12px 0;color:#f7f7f8}
.v7muted{color:#b7bac2;font-size:12px;line-height:1.5}.v7grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.v7box input,.v7box select{width:100%;background:#111216;color:#fff;border:1px solid #454954;border-radius:9px;padding:10px;margin:5px 0 9px}
.v7box button{margin:3px}.v7day{background:#24272e;border-radius:11px;padding:10px;margin:8px 0}.v7tag{display:inline-block;background:#3a2022;color:#ffb4b4;border-radius:15px;padding:3px 8px;font-size:10px;margin:4px}
.v7item{border-top:1px solid #41444c;padding:9px 0}.v7actions{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
.v7box a{color:#ffb4b4}.v7progress{height:8px;border-radius:9px;background:#41444c;overflow:hidden}.v7progress i{display:block;height:100%;background:#ef4444;width:0}
.v7preview{max-width:100%;max-height:210px;border-radius:10px;margin:8px 0}
@media(max-width:380px){.v7grid{grid-template-columns:1fr}}
`;document.head.appendChild(s)}
function patchMuscles(){
 const lib=$('v6Library');if(!lib)return;
 const host=$('v6Groups'),parts=$('v6Parts'),list=$('v6Exercises');if(!host||!parts||!list)return;
 const buttons=[...host.querySelectorAll('[data-g]')];
 buttons.forEach(b=>{
  if(!['Biceps','Triceps'].includes(b.dataset.g))return;
  b.onclick=()=>{
   host.querySelectorAll('[data-g]').forEach(x=>x.classList.toggle('active',x===b));
   const rows=catalog.filter(x=>x[0]===b.dataset.g);
   parts.innerHTML=rows.map((x,i)=>`<button class="v6pick ${i===0?'active':''}" data-v7part="${esc(x[1])}">${esc(x[1])}</button>`).join('');
   const show=p=>{parts.querySelectorAll('[data-v7part]').forEach(x=>x.classList.toggle('active',x.dataset.v7part===p));const row=rows.find(x=>x[1]===p);list.innerHTML=`<h4>${b.dataset.g} · ${p} <span class="v7tag">10 verified target options</span></h4>`+row[2].map((n,i)=>`<div class="v7day"><b>${i+1}. ${esc(n)}</b><div class="v7muted">Primary target: ${b.dataset.g} · ${p}</div><button data-v7add="${esc(n)}">Add to Multi-Set</button></div>`).join('');list.querySelectorAll('[data-v7add]').forEach(x=>x.onclick=()=>fillMulti(x.dataset.v7add,p));};
   parts.querySelectorAll('[data-v7part]').forEach(x=>x.onclick=()=>show(x.dataset.v7part));show(rows[0][1]);
  };
 });
}
let selectedTarget='';
function ensureTargetPicker(){
 const form=$('v51Workout');if(!form||$('v7Target'))return;
 const label=document.createElement('label');label.textContent='Primary muscle target';
 const sel=document.createElement('select');sel.id='v7Target';sel.innerHTML='<option value="">Choose target muscle</option>'+['Upper Chest','Middle Chest','Lower Chest','Biceps — Long Head','Biceps — Short Head','Triceps — Long Head','Triceps — Lateral Head','Triceps — Medial Head','Forearms','Front Deltoid','Side Deltoid','Rear Deltoid','Lats / Width','Upper Back / Rhomboids','Lower Back / Erectors','Quadriceps','Hamstrings','Glutes','Calves','Upper Abs','Lower Abs','Obliques / Side Core','Other / Manual'].map(x=>`<option>${esc(x)}</option>`).join('');
 const name=$('v51name');if(name){name.insertAdjacentElement('afterend',label);label.insertAdjacentElement('afterend',sel)}
 sel.onchange=()=>selectedTarget=sel.value;
 const saveBtn=$('v51save');if(saveBtn&&!saveBtn.dataset.v7bound){saveBtn.dataset.v7bound='1';saveBtn.addEventListener('click',()=>setTimeout(()=>tagLatestMulti(),120));}
}
function fillMulti(name,target){if($('v51name')){$('v51name').value=name;const s=$('v7Target');if(s){s.value=target;s.dispatchEvent(new Event('change'))}$('v51Workout')?.scrollIntoView({behavior:'smooth',block:'center'})}}
function tagLatestMulti(){
 const s=read(MULTI,{workouts:[]}),a=s.workouts||[];if(!a.length)return;
 const x=a[0],t=selectedTarget||targetFor(x.name,'');
 if(t&&t!=='Not tagged — choose target'){x.target=t;write(MULTI,s)}
 selectedTarget='';
}
function targetBadges(){
 const host=$('v51history');if(!host)return;
 host.querySelectorAll('.v51item').forEach(item=>{
  const b=item.querySelector('b');if(!b||item.querySelector('.v7tag'))return;
  const s=read(MULTI,{workouts:[]}),x=(s.workouts||[]).find(z=>z.name===b.textContent.trim());
  const t=x?.target||targetFor(b.textContent.trim(),'');
  if(t&&t!=='Not tagged — choose target'){const el=document.createElement('div');el.className='v7tag';el.textContent='Target: '+t;b.insertAdjacentElement('afterend',el)}
 });
}
function setupLens(){
 const media=$('v6Media'),preview=$('v6Preview'),lens=$('v6Lens');if(!media||!lens||$('v7LensShare'))return;
 const share=document.createElement('button');share.id='v7LensShare';share.type='button';share.textContent='Share this photo to Google Lens';lens.insertAdjacentElement('beforebegin',share);
 const tip=document.createElement('p');tip.className='v7muted';tip.textContent='Android share panel में Google / Lens चुनें, अगर उपलब्ध हो। अगर Lens विकल्प न दिखे तो नीचे Open Lens दबाकर Lens में image icon से यही photo चुनें।';share.insertAdjacentElement('afterend',tip);
 share.onclick=async()=>{
  const f=media.files?.[0];if(!f||!f.type.startsWith('image/'))return alert('पहले एक photo चुनें। Video को Lens पर image की तरह share नहीं किया जा सकता।');
  try{if(!navigator.share||!navigator.canShare?.({files:[f]}))throw new Error('File sharing is not supported here');await navigator.share({files:[f],title:'Identify this exercise',text:'What is the name of this exercise?'});}
  catch(e){if(e.name!=='AbortError')alert('इस browser में direct photo sharing उपलब्ध नहीं है। Open Google Lens दबाएँ और Lens के image upload icon से यही photo चुनें।')}
 };
 if(media&&!media.dataset.v7preview){media.dataset.v7preview='1';media.addEventListener('change',()=>{const f=media.files?.[0];if(!f)return;const u=URL.createObjectURL(f);if(preview)preview.innerHTML=f.type.startsWith('video/')?`<video class="v7preview" controls src="${u}"></video>`:`<img class="v7preview" src="${u}" alt="Selected exercise photo">`;});}
 lens.href='https://lens.google.com/upload';
 lens.textContent='Open Google Lens (upload selected photo there)';
}
function searchButtons(){
 const g=$('v6Google'),y=$('v6Youtube');if(g)g.onclick=()=>{const q=$('v6Recognized')?.value.trim();if(!q)return alert('पहले Lens से confirm किया हुआ exercise name डालें।');window.open('https://www.google.com/search?q='+encodeURIComponent(q+' exercise proper form muscles'),'_blank','noopener')};
 if(y)y.onclick=()=>{const q=$('v6Recognized')?.value.trim();if(!q)return alert('पहले exercise name डालें।');window.open('https://www.youtube.com/results?search_query='+encodeURIComponent(q+' exercise tutorial proper form'),'_blank','noopener')};
 const add=$('v6Add');if(add&&!add.dataset.v7bound){add.dataset.v7bound='1';add.onclick=()=>{const q=$('v6Recognized')?.value.trim();if(!q)return alert('पहले exercise name डालें।');const known=targetFor(q,'');fillMulti(q,known==='Not tagged — choose target'?'':known);};}
}
function ensureCalendar(){
 const page=$('calendar');if(!page)return;
 const host=$('v6DaySummary');if(!host)return;
 const input=$('v6Date');if(input&&!input.dataset.v7bound){input.dataset.v7bound='1';input.addEventListener('change',renderCalendar)}
 renderCalendar();
}
function renderCalendar(){
 const host=$('v6DaySummary');if(!host)return;
 const date=$('v6Date')?.value||today(),db=read(KEY,{foods:[],workouts:[],waters:[]}),multi=read(MULTI,{workouts:[]}),steps=read(STEP,{goal:8000,days:{}});
 const foods=(db.foods||[]).filter(x=>x.date===date),waters=(db.waters||[]).filter(x=>x.date===date),base=(db.workouts||[]).filter(x=>x.date===date),mw=(multi.workouts||[]).filter(x=>x.date===date);
 const sum=foods.reduce((a,x)=>{['cal','protein','carbs','fat','fiber'].forEach(k=>a[k]+=Number(x[k])||0);return a},{cal:0,protein:0,carbs:0,fat:0,fiber:0}),water=waters.reduce((a,x)=>a+(+x.ml||0),0),step=steps.days[date]||0;
 const food=foods.length?foods.map(x=>`<div class="v7item"><b>${esc(x.meal||'Snacks')}:</b> ${esc(x.name)} · ${esc(x.qty||'')} · ${+x.cal||0} kcal<div class="v7actions"><button class="secondary" data-food-edit="${x.id}">Edit food</button></div></div>`).join(''):'<p class="v7muted">No food entries.</p>';
 const waterHtml=waters.length?waters.map(x=>`<div class="v7item">${+x.ml||0} ml · ${esc(x.time||'')}<div class="v7actions"><button class="secondary" data-water-edit="${x.id}">Edit water</button><button class="danger" data-water-del="${x.id}">Delete</button></div></div>`).join(''):'<p class="v7muted">No water entries.</p>';
 const multiHtml=mw.length?mw.map(x=>`<div class="v7item"><b>${esc(x.name)}</b> <span class="v7tag">Target: ${esc(x.target||targetFor(x.name,''))}</span><div class="v7muted">${(x.sets||[]).map((s,i)=>`Set ${i+1}: ${+s.weight||0} kg × ${+s.reps||0}`).join(' · ')}</div><button class="secondary" data-multi-edit="${x.id}">Edit workout</button></div>`).join(''):'<p class="v7muted">No Multi-Set entries.</p>';
 const baseHtml=base.length?base.map(x=>`<div class="v7item"><b>${esc(x.name)}</b> · Set ${+x.set||1} · ${+x.weight||0} kg × ${+x.reps||0} reps · ${x.done?'Done':'Pending'}<div class="v7actions"><button class="secondary" data-base-edit="${x.id}">Edit workout</button></div></div>`).join(''):'<p class="v7muted">No basic workout entries.</p>';
 host.innerHTML=`<div class="v7day"><h4>Daily summary · ${esc(date)}</h4>${Math.round(sum.cal)} kcal · Protein ${sum.protein.toFixed(1)}g · Carbs ${sum.carbs.toFixed(1)}g · Fat ${sum.fat.toFixed(1)}g · Fiber ${sum.fiber.toFixed(1)}g<br>Water ${water} ml · Steps ${step.toLocaleString('en-IN')}</div><h3>Workout · Multi-Set</h3>${multiHtml}<h3>Workout · Basic log</h3>${baseHtml}<h3>Food by meal</h3>${food}<h3>Water log</h3>${waterHtml}`;
 host.querySelectorAll('[data-food-edit]').forEach(b=>b.onclick=()=>editFood(date,b.dataset.foodEdit));
 host.querySelectorAll('[data-water-edit]').forEach(b=>b.onclick=()=>editWater(date,b.dataset.waterEdit));
 host.querySelectorAll('[data-water-del]').forEach(b=>b.onclick=()=>{const d=read(KEY,{});d.waters=(d.waters||[]).filter(x=>String(x.id)!==b.dataset.waterDel);write(KEY,d);renderCalendar()});
 host.querySelectorAll('[data-multi-edit]').forEach(b=>b.onclick=()=>editMulti(date,b.dataset.multiEdit));
 host.querySelectorAll('[data-base-edit]').forEach(b=>b.onclick=()=>editBase(date,b.dataset.baseEdit));
}
function editFood(date,id){
 const d=read(KEY,{}),x=(d.foods||[]).find(z=>String(z.id)===String(id));if(!x)return;
 const name=prompt('Food name:',x.name);if(name===null)return;const qty=prompt('Quantity:',x.qty||'');if(qty===null)return;const meal=prompt('Meal (Breakfast/Lunch/Dinner/Snacks):',x.meal||'Snacks');if(meal===null)return;
 const fields=['cal','protein','carbs','fat','fiber'];const vals={};for(const k of fields){const v=prompt(k+':',x[k]??0);if(v===null)return;vals[k]=Math.max(0,Number(v)||0)}
 x.name=name.trim()||x.name;x.qty=qty;x.meal=meal;Object.assign(x,vals);write(KEY,d);renderCalendar();
}
function editWater(date,id){const d=read(KEY,{}),x=(d.waters||[]).find(z=>String(z.id)===String(id));if(!x)return;const ml=prompt('Water amount (ml):',x.ml);if(ml===null)return;const time=prompt('Time:',x.time||'');if(time===null)return;x.ml=Math.max(0,Number(ml)||0);x.time=time;write(KEY,d);renderCalendar()}
function editMulti(date,id){
 const d=read(MULTI,{workouts:[]}),x=(d.workouts||[]).find(z=>String(z.id)===String(id));if(!x)return;
 const name=prompt('Exercise name:',x.name);if(name===null)return;const target=prompt('Primary muscle target:',x.target||targetFor(name,''));if(target===null)return;
 x.name=name.trim()||x.name;x.target=target;let sets=[];
 for(let i=0;i<(x.sets||[]).length;i++){const s=x.sets[i],w=prompt('Set '+(i+1)+' weight (kg):',s.weight);if(w===null)return;const r=prompt('Set '+(i+1)+' reps:',s.reps);if(r===null)return;sets.push({weight:Math.max(0,+w||0),reps:Math.max(0,+r||0)})}
 x.sets=sets;write(MULTI,d);renderCalendar();
}
function editBase(date,id){const d=read(KEY,{}),x=(d.workouts||[]).find(z=>String(z.id)===String(id));if(!x)return;const name=prompt('Exercise name:',x.name);if(name===null)return;const set=prompt('Set number:',x.set);if(set===null)return;const weight=prompt('Weight (kg):',x.weight);if(weight===null)return;const reps=prompt('Reps:',x.reps);if(reps===null)return;const done=confirm('Mark this workout as completed?');x.name=name.trim()||x.name;x.set=Math.max(1,+set||1);x.weight=Math.max(0,+weight||0);x.reps=Math.max(0,+reps||0);x.done=done;write(KEY,d);renderCalendar()}
function mountSteps(){
 const home=$('home');if(!home||$('v7Steps'))return;
 const box=document.createElement('div');box.id='v7Steps';box.className='v7box';box.innerHTML=`<h3>👟 Daily Step Counter</h3><p class="v7muted">Phone motion sensor estimate works only while this page is open and permitted. For the most reliable total, compare with your phone's health / fitness app and correct the number below.</p><div class="v7grid"><div><div class="v7muted">TODAY'S STEPS</div><div id="v7StepCount" style="font-size:28px;font-weight:850">0</div></div><div><label>Daily step target</label><input id="v7StepGoal" type="number" min="500" max="50000" value="8000"></div></div><div class="v7progress"><i id="v7StepBar"></i></div><div id="v7StepStatus" class="v7muted">Sensor stopped.</div><div class="v7grid"><button id="v7StartSteps">Start sensor estimate</button><button id="v7StopSteps" class="secondary">Pause</button></div><label>Correct / enter today's steps</label><input id="v7ManualSteps" type="number" min="0" placeholder="Enter total steps"><button id="v7SaveSteps">Save steps & target</button>`;
 home.appendChild(box);
 const s=read(STEP,{goal:8000,days:{}});$('v7StepGoal').value=s.goal||8000;$('v7ManualSteps').value=s.days?.[today()]||0;
 const draw=()=>{const z=read(STEP,{goal:8000,days:{}}),n=z.days?.[today()]||0,g=z.goal||8000;$('v7StepCount').textContent=n.toLocaleString('en-IN');$('v7StepBar').style.width=Math.min(100,n/g*100)+'%';$('v7StepStatus').textContent=(n>=g?'Target achieved · ':'')+Math.round(n/g*100)+'% of daily target';};
 $('v7SaveSteps').onclick=()=>{const z=read(STEP,{goal:8000,days:{}});z.goal=Math.max(500,Math.min(50000,+$('v7StepGoal').value||8000));z.days=z.days||{};z.days[today()]=Math.max(0,+$('v7ManualSteps').value||0);write(STEP,z);draw();};
 let running=false,lastPeak=0,above=false;
 const onMotion=e=>{if(!running)return;const a=e.accelerationIncludingGravity;if(!a)return;const mag=Math.sqrt((a.x||0)**2+(a.y||0)**2+(a.z||0)**2);const now=Date.now();if(mag>12.2&&!above&&now-lastPeak>320){above=true;lastPeak=now;const z=read(STEP,{goal:8000,days:{}});z.days=z.days||{};z.days[today()]=(z.days[today()]||0)+1;write(STEP,z);draw()}if(mag<10.5)above=false;};
 $('v7StartSteps').onclick=async()=>{if(!('DeviceMotionEvent'in window)){ $('v7StepStatus').textContent='Motion sensor is not available in this browser. Enter steps manually.';return;}try{if(typeof DeviceMotionEvent.requestPermission==='function'){const p=await DeviceMotionEvent.requestPermission();if(p!=='granted')throw new Error('Permission denied')}if(!running){running=true;window.addEventListener('devicemotion',onMotion);$('v7StepStatus').textContent='Sensor estimate running while app stays open.'}}catch(e){$('v7StepStatus').textContent='Sensor permission unavailable. Enter steps manually.'}};
 $('v7StopSteps').onclick=()=>{running=false;window.removeEventListener('devicemotion',onMotion);$('v7StepStatus').textContent='Sensor paused.'};
 draw();
}
function init(){
 addStyle();patchMuscles();ensureTargetPicker();setupLens();searchButtons();ensureCalendar();mountSteps();
 const hist=$('v51history');if(hist){new MutationObserver(()=>{targetBadges()}).observe(hist,{childList:true,subtree:true});targetBadges()}
 const oldShow=window.showPage;if(oldShow&&!oldShow.__v7){const wrap=function(id){oldShow.call(this,id);if(id==='calendar')renderCalendar()};wrap.__v7=true;window.showPage=wrap}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(init,700));else setTimeout(init,700);
})();
