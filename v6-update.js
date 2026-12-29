/* SK FIT PRO V6.0 — strict muscle library, target labels, calendar, camera helper, editable diet plans
   Preserves existing skfitpro_v1, skfitpro_v5_addon and skfitpro_v5_5 storage. */
(()=>{'use strict';
const $=id=>document.getElementById(id), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const localDate=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||f}catch(e){return f}};
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const groups=[
['Chest','Upper Chest','Incline Barbell Bench Press|Incline Dumbbell Press|Low-to-High Cable Fly|Incline Smith Press|Incline Machine Press|Incline Dumbbell Fly|Incline Push-up|Single-Arm Low-to-High Cable Press|Reverse-Grip Bench Press|Incline Cable Press'],
['Chest','Middle Chest','Flat Barbell Bench Press|Flat Dumbbell Bench Press|Machine Chest Press|Flat Dumbbell Fly|Cable Chest Fly|Pec Deck Fly|Push-up|Smith Machine Bench Press|Neutral-Grip Dumbbell Press|Single-Arm Cable Press'],
['Chest','Lower Chest','Chest Dip (Forward Lean)|Decline Barbell Bench Press|Decline Dumbbell Press|High-to-Low Cable Fly|Decline Machine Press|Decline Push-up|Assisted Chest Dip|Single-Arm High-to-Low Cable Fly|Decline Smith Press|Plate-Loaded Decline Press'],
['Biceps','Long Head','Incline Dumbbell Curl|Bayesian Cable Curl|Narrow-Grip Barbell Curl|Behind-the-Body Cable Curl|Drag Curl|Close-Grip EZ-Bar Curl|Incline Hammer Curl|Single-Arm Bayesian Curl|Dumbbell Supinating Curl|Cable Curl Behind Torso'],
['Biceps','Short Head','Wide-Grip Barbell Curl|Preacher Curl|Spider Curl|Concentration Curl|Wide-Grip EZ-Bar Curl|Machine Preacher Curl|Wide-Grip Cable Curl|Seated Alternating Curl|High Cable Curl|Supported Dumbbell Curl'],
['Triceps','Long Head','Overhead Cable Extension|Seated Overhead Dumbbell Extension|EZ-Bar Skull Crusher|Incline Skull Crusher|Single-Arm Overhead Cable Extension|Dumbbell French Press|Rope Overhead Extension|Lying Dumbbell Extension|Cross-Body Cable Extension|PJR Pullover'],
['Triceps','Lateral Head','Rope Pushdown|Straight-Bar Pushdown|Reverse-Grip Pushdown|Cable Kickback|V-Bar Pushdown|Machine Dip|Single-Arm Cable Pushdown|Band Pushdown|Cable Pressdown|Triceps Pressdown'],
['Triceps','Medial Head','Reverse-Grip Cable Pushdown|Underhand Single-Arm Pushdown|Reverse-Grip EZ Pushdown|Close-Grip Push-up|Close-Grip Floor Press|Single-Arm Reverse Pushdown|Band Reverse Pushdown|Light Cable Pressdown|JM Press|Diamond Push-up'],
['Forearms','Wrist Flexors','Seated Wrist Curl|Behind-the-Back Wrist Curl|Dumbbell Wrist Curl|Barbell Wrist Curl|Cable Wrist Curl|Single-Arm Cable Wrist Curl|Wrist Roller Flexion|Finger Curl|Underhand Wrist Curl|Plate Pinch Hold'],
['Forearms','Wrist Extensors','Reverse Wrist Curl|Dumbbell Reverse Wrist Curl|Barbell Reverse Wrist Curl|Cable Reverse Wrist Curl|Wrist Roller Extension|Band Wrist Extension|Reverse EZ-Bar Curl|Zottman Curl|Finger Extension Band| pronation-Supination Drill'],
['Shoulders','Front Deltoid','Seated Dumbbell Shoulder Press|Standing Barbell Overhead Press|Arnold Press|Dumbbell Front Raise|Cable Front Raise|Landmine Shoulder Press|Machine Shoulder Press|Single-Arm Dumbbell Press|Plate Front Raise|Pike Push-up'],
['Shoulders','Side Deltoid','Dumbbell Lateral Raise|Cable Lateral Raise|Lean-Away Cable Lateral Raise|Machine Lateral Raise|One-Arm Cable Lateral Raise|Seated Lateral Raise|Partial Lateral Raise|Behind-the-Back Cable Lateral Raise|Lateral Raise Machine|Dumbbell Lateral Raise'],
['Shoulders','Rear Deltoid','Reverse Pec Deck|Bent-Over Dumbbell Reverse Fly|Cable Rear-Delt Fly|Chest-Supported Rear-Delt Raise|Face Pull|Single-Arm Cable Rear Fly|Incline Bench Reverse Fly|Wide-Elbow Cable Row|Band Pull-Apart|Reverse Machine Fly'],
['Back','Lats / Width','Wide-Grip Lat Pulldown|Neutral-Grip Lat Pulldown|Pull-up|Assisted Pull-up|Single-Arm Cable Pulldown|Straight-Arm Pulldown|Close-Grip Pulldown|Kneeling Lat Pulldown|Machine Pullover|Dumbbell Pullover'],
['Back','Upper Back / Rhomboids','Chest-Supported Row|T-Bar Row|Seated Cable Row|Bent-Over Barbell Row|Single-Arm Dumbbell Row|Machine High Row|Wide-Grip Cable Row|Inverted Row|Meadows Row|Prone W Raise'],
['Back','Lower Back / Erectors','45-Degree Back Extension|Romanian Deadlift|Conventional Deadlift|Rack Pull|Bird Dog|Cable Pull-Through|Good Morning (Light)|Reverse Hyperextension|Back Extension Machine|Hip Hinge Drill'],
['Legs','Quadriceps','Barbell Back Squat|Front Squat|Leg Press|Hack Squat|Leg Extension|Bulgarian Split Squat|Goblet Squat|Walking Lunge|Step-up|Smith Machine Squat'],
['Legs','Hamstrings','Seated Leg Curl|Lying Leg Curl|Romanian Deadlift|Single-Leg Romanian Deadlift|Nordic Curl|Good Morning|Cable Leg Curl|Glute-Ham Raise|Stability-Ball Leg Curl|Dumbbell Stiff-Leg Deadlift'],
['Legs','Glutes','Barbell Hip Thrust|Glute Bridge|Cable Glute Kickback|Step-up|Deep Squat|Reverse Lunge|Smith Machine Hip Thrust|Single-Leg Hip Thrust|Cable Pull-Through|Glute-Biased Back Extension'],
['Legs','Calves','Standing Calf Raise|Leg Press Calf Raise|Smith Machine Calf Raise|Single-Leg Standing Calf Raise|Donkey Calf Raise|Calf Raise on Hack Squat|Bodyweight Calf Raise|Step Calf Raise|Machine Standing Calf Raise|Farmer Calf Walk'],
['Core','Upper Abs','Cable Crunch|Weighted Crunch|Decline Sit-up|Machine Crunch|Stability-Ball Crunch|Kneeling Rope Crunch|Ab-Mat Crunch|Plate-Loaded Crunch|V-Up|Toe Reach'],
['Core','Lower Abs','Hanging Knee Raise|Hanging Leg Raise|Reverse Crunch|Captain Chair Knee Raise|Lying Leg Raise|Bench Reverse Crunch|Garhammer Raise|Dead Bug|Toe Reach|Reverse Crunch on Bench'],
['Core','Obliques / Side Core','Side Plank|Cable Woodchop|Pallof Press|Russian Twist|Side Bend|Hanging Knee Raise with Twist|Cross-Body Mountain Climber|Suitcase Carry|Cable Side Crunch|Half-Kneeling Cable Chop']
];
const targetByName={};
groups.forEach(g=>g[2].split('|').forEach(n=>targetByName[n.toLowerCase()]=g[1]));
const style=document.createElement('style');style.textContent=`
.v6box{background:#1b1d22;border:1px solid #41444c;border-radius:15px;padding:13px;margin:12px 0;color:#f7f7f8}
.v6muted{color:#b7bac2;font-size:12px;line-height:1.5}.v6grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
.v6box button{margin:3px}.v6pick{background:#292c34;border:1px solid #454954;text-align:left;width:100%}.v6pick.active{background:#70252a;border-color:#ef4444}
.v6exercise{background:#24272e;border:1px solid #454954;border-radius:10px;padding:10px;margin:7px 0}
.v6tag{display:inline-block;background:#3a2022;color:#ffb4b4;border-radius:15px;padding:3px 8px;font-size:10px;margin:4px}
.v6box input,.v6box select{width:100%;background:#111216;color:#fff;border:1px solid #454954;border-radius:9px;padding:10px;margin:5px 0 9px}
.v6day{background:#24272e;border-radius:11px;padding:10px;margin:8px 0}.v6day h4{margin:0 0 6px}
.v6video{width:100%;max-height:220px;border-radius:10px;margin:8px 0}
@media(max-width:380px){.v6grid{grid-template-columns:1fr}}
`;document.head.appendChild(style);

function mountLibrary(){
 const old=$('v51Muscles');if(old)old.remove();
 const anatomy=$('anatomy3d')?.closest('.card');if(anatomy)anatomy.remove();
 const oldSearch=$('exerciseSearch')?.closest('.card');if(oldSearch)oldSearch.remove();
 const section=$('workout');if(!section||$('v6Library'))return;
 const box=document.createElement('div');box.id='v6Library';box.className='v6box';
 box.innerHTML=`<h3>V6 · Correct Muscle-wise Exercise Library</h3><p class="v6muted">पहले Muscle चुनें, फिर उसका exact part। हर part में उसी target के 10 exercise options हैं।</p><div id="v6Groups" class="v6grid"></div><div id="v6Parts" class="v6grid" style="margin-top:8px"></div><div id="v6Exercises"></div>
 <hr><h3>📷 Identify an Exercise</h3><p class="v6muted">कैमरा से फोटो लें या वीडियो चुनें। Google Lens में फोटो manually खोलकर पहचान confirm करें; फिर नाम डालकर Google/YouTube खोजें या Multi-Set में जोड़ें।</p>
 <label>Take photo / choose photo or video</label><input id="v6Media" type="file" accept="image/*,video/*" capture="environment">
 <div id="v6Preview"></div><a id="v6Lens" href="https://lens.google.com/" target="_blank" rel="noopener">Open Google Lens to identify photo</a>
 <label>Confirmed exercise name</label><input id="v6Recognized" placeholder="Exercise name after checking Lens">
 <div class="v6grid"><button id="v6Google">Search on Google</button><button id="v6Youtube" class="secondary">Find YouTube video</button><button id="v6Add" class="full">Add to Multi-Set workout</button></div>`;
 const h=section.querySelector('h2');h.after(box);
 const cats=[...new Set(groups.map(x=>x[0]))];$('v6Groups').innerHTML=cats.map((x,i)=>`<button class="v6pick ${i===0?'active':''}" data-g="${esc(x)}">${esc(x)}</button>`).join('');
 $('v6Groups').querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{document.querySelectorAll('#v6Groups [data-g]').forEach(x=>x.classList.remove('active'));b.classList.add('active');parts(b.dataset.g)});
 parts(cats[0]);
 $('v6Media').onchange=()=>{const f=$('v6Media').files[0],p=$('v6Preview');if(!f){p.innerHTML='';return}const u=URL.createObjectURL(f);p.innerHTML=f.type.startsWith('video/')?`<video class="v6video" controls src="${u}"></video>`:`<img class="v6video" src="${u}" alt="Exercise photo preview">`};
 $('v6Google').onclick=()=>{const q=$('v6Recognized').value.trim();if(q)window.open('https://www.google.com/search?q='+encodeURIComponent(q+' exercise muscles form'),'_blank')};
 $('v6Youtube').onclick=()=>{const q=$('v6Recognized').value.trim();if(q)window.open('https://www.youtube.com/results?search_query='+encodeURIComponent(q+' exercise tutorial'),'_blank')};
 $('v6Add').onclick=()=>{const q=$('v6Recognized').value.trim();if(!q)return alert('पहले exercise का नाम लिखें।');if($('v51name')){$('v51name').value=q;$('v51Workout')?.scrollIntoView({behavior:'smooth',block:'center'});$('v51sets')?.querySelectorAll('input')[0]?.focus()}else alert('Multi-Set form नहीं मिला।')};
}
function parts(group){const a=groups.filter(x=>x[0]===group);$('v6Parts').innerHTML=a.map((x,i)=>`<button class="v6pick ${i===0?'active':''}" data-p="${esc(x[1])}">${esc(x[1])}</button>`).join('');$('v6Parts').querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{document.querySelectorAll('#v6Parts [data-p]').forEach(x=>x.classList.remove('active'));b.classList.add('active');exercises(b.dataset.p)});exercises(a[0][1])}
function exercises(part){const g=groups.find(x=>x[1]===part);if(!g)return;const host=$('v6Exercises');host.innerHTML=`<h4>${esc(g[0])} · ${esc(part)} <span class="v6tag">10 exercises</span></h4>`+g[2].split('|').map((n,i)=>`<div class="v6exercise"><b>${i+1}. ${esc(n)}</b><div class="v6muted">Target: ${esc(part)}. Secondary muscles may assist.</div><div class="v6grid"><button data-add="${esc(n)}">Add to Multi-Set</button><button class="secondary" data-yt="${esc(n)}">YouTube form</button></div></div>`).join('');
 host.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{if($('v51name')){$('v51name').value=b.dataset.add;$('v51Workout')?.scrollIntoView({behavior:'smooth',block:'center'})}});
 host.querySelectorAll('[data-yt]').forEach(b=>b.onclick=()=>window.open('https://www.youtube.com/results?search_query='+encodeURIComponent(b.dataset.yt+' proper form tutorial'),'_blank'));
}

function addTargetBadges(){
 const host=$('v51history');if(!host)return;
 host.querySelectorAll('.v51item').forEach(item=>{if(item.querySelector('.v6-target'))return;const name=item.querySelector('b')?.textContent?.trim();const target=targetByName[(name||'').toLowerCase()];if(target){const badge=document.createElement('div');badge.className='v6-target v6tag';badge.textContent='Target: '+target;item.querySelector('b')?.insertAdjacentElement('afterend',badge)}});
}
function mountCalendar(){
 const nav=document.querySelector('.tabs');if(!nav||$('v6Calendar'))return;
 const btn=document.createElement('button');btn.dataset.page='calendar';btn.innerHTML='<b>🗓</b>Calendar';btn.onclick=()=>showPage('calendar');nav.insertBefore(btn,nav.querySelector('[data-page="about"]'));
 const page=document.createElement('section');page.id='calendar';page.className='page';page.innerHTML=`<h2>Daily History Calendar</h2><div class="v6box"><label>Select date</label><input id="v6Date" type="date" value="${localDate()}"><p class="v6muted">हर दिन का workout, meals, nutrition और पानी अलग-अलग history में सुरक्षित रहता है।</p><div id="v6DaySummary"></div></div>`;
 $('about').before(page);$('v6Date').onchange=renderCalendar;
 const old=window.showPage;window.showPage=function(id){old.call(this,id);if(id==='calendar')renderCalendar()};
 renderCalendar();
}
function renderCalendar(){
 if(!$('v6DaySummary'))return;
 const date=$('v6Date').value||localDate();
 const base=read('skfitpro_v1',{foods:[],workouts:[],waters:[]});
 const multi=read('skfitpro_v5_addon',{workouts:[]});
 const foods=(base.foods||[]).filter(x=>x.date===date);
 const waters=(base.waters||[]).filter(x=>x.date===date);
 const baseWork=(base.workouts||[]).filter(x=>x.date===date);
 const multiWork=(multi.workouts||[]).filter(x=>x.date===date);
 const totals=foods.reduce((a,x)=>{['cal','protein','carbs','fat','fiber'].forEach(k=>a[k]+=Number(x[k])||0);return a},{cal:0,protein:0,carbs:0,fat:0,fiber:0});
 const water=waters.reduce((a,x)=>a+(Number(x.ml)||0),0);
 const foodHtml=['Breakfast','Lunch','Dinner','Snacks'].map(m=>{const a=foods.filter(x=>(x.meal||'Snacks')===m);return a.length?`<div class="v6day"><h4>${m}</h4>${a.map(x=>`<div>${esc(x.name)} · ${esc(x.qty||'')} · ${x.cal||0} kcal · P ${x.protein||0}g</div>`).join('')}</div>`:''}).join('')||'<p class="v6muted">इस तारीख पर खाना सेव नहीं है।</p>';
 const workoutHtml=multiWork.length?multiWork.map(x=>`<div class="v6day"><b>${esc(x.name)}</b><div class="v6muted">${esc(targetByName[(x.name||'').toLowerCase()]||x.target||'Muscle target not tagged')}</div>${(x.sets||[]).map((s,i)=>`Set ${i+1}: ${s.weight||0} kg × ${s.reps||0} reps`).join('<br>')}</div>`).join(''):'<p class="v6muted">इस तारीख पर Multi-Set workout नहीं है।</p>';
 const baseHtml=baseWork.length?baseWork.map(x=>`<div>${esc(x.name)} · ${x.weight||0} kg × ${x.reps||0} reps</div>`).join(''):'';
 $('v6DaySummary').innerHTML=`<div class="v6day"><h4>Nutrition summary</h4>${Math.round(totals.cal)} kcal · Protein ${totals.protein.toFixed(1)} g · Carbs ${totals.carbs.toFixed(1)} g · Fat ${totals.fat.toFixed(1)} g · Fiber ${totals.fiber.toFixed(1)} g<br>Water: ${water} ml (${waters.length} entries)</div><h3>Workout</h3>${workoutHtml}${baseHtml?`<div class="v6day"><b>Legacy workout entries</b>${baseHtml}</div>`:''}<h3>Food by meal</h3>${foodHtml}<div class="v6day"><h4>Water log</h4>${waters.length?waters.map(x=>`${x.ml} ml · ${esc(x.time||'')}`).join('<br>'):'No water entries.'}</div>`;
}

function dietEditor(){
 const board=$('v55PlanBoard');if(!board)return;
 if(!$('v6DietActions')){const a=document.createElement('div');a.id='v6DietActions';a.className='v6box';a.innerHTML='<h3>My Diet · Edit & Save</h3><p class="v6muted">बने हुए multi-day plan के हर meal को edit करें और अपनी diet में सेव करें।</p><button id="v6SaveDiet">Save this plan to My Diet</button><div id="v6SavedDiets"></div>';board.insertAdjacentElement('afterend',a);$('v6SaveDiet').onclick=saveDiet;$('v6SavedDiets').innerHTML='';}
 const p=read('skfitpro_v5_5',{}).plan;if(!p||!Array.isArray(p.items))return;
 board.querySelectorAll('.v55check').forEach(label=>{
  if(label.querySelector('[data-v6-edit]'))return;
  const input=label.querySelector('[data-check]');if(!input)return;
  const id=input.dataset.check,idx=p.items.findIndex(x=>String(x.id)===String(id));if(idx<0)return;
  const b=document.createElement('button');b.type='button';b.dataset.v6Edit=String(idx);b.className='secondary';b.textContent='Edit meal';
  b.onclick=()=>{const item=p.items[idx];const name=prompt('Meal / food name:',item.name);if(name===null)return;const meal=prompt('Meal category (Breakfast/Lunch/Dinner/Snacks):',item.meal);if(meal===null)return;const cal=prompt('Calories (kcal):',item.cal);if(cal===null)return;const protein=prompt('Protein (g):',item.p);if(protein===null)return;item.name=name.trim()||item.name;item.meal=meal.trim()||item.meal;item.cal=Math.max(0,Number(cal)||0);item.p=Math.max(0,Number(protein)||0);save('skfitpro_v5_5',read('skfitpro_v5_5',{}));location.reload()};
  label.appendChild(b);
 });
}
function saveDiet(){
 const s=read('skfitpro_v5_5',{}),p=s.plan;if(!p)return alert('पहले Diet Plan Builder से plan बनाइए।');
 const saved=read('skfitpro_v6_saved_diets',[]);saved.unshift({id:Date.now(),name:p.days+' day diet · '+(p.created||localDate()),savedAt:localDate(),plan:JSON.parse(JSON.stringify(p))});save('skfitpro_v6_saved_diets',saved);
 showSavedDiets();alert('Diet plan My Diet में save हो गया।');
}
function showSavedDiets(){const host=$('v6SavedDiets');if(!host)return;const a=read('skfitpro_v6_saved_diets',[]);host.innerHTML=a.length?a.map(x=>`<div class="v6day"><b>${esc(x.name)}</b><div class="v6muted">Saved ${esc(x.savedAt)} · ${x.plan.items.length} meals</div><button data-load="${x.id}">Load this diet</button><button class="secondary" data-remove="${x.id}">Delete</button></div>`).join(''):'<p class="v6muted">अभी कोई saved diet नहीं है।</p>';host.querySelectorAll('[data-load]').forEach(b=>b.onclick=()=>{const x=a.find(z=>String(z.id)===b.dataset.load);if(!x)return;const s=read('skfitpro_v5_5',{});s.plan=JSON.parse(JSON.stringify(x.plan));save('skfitpro_v5_5',s);alert('Saved diet loaded. Meals page खोलें।')});host.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{save('skfitpro_v6_saved_diets',a.filter(x=>String(x.id)!==b.dataset.remove));showSavedDiets()})}
function watch(){
 const hist=$('v51history');if(hist)new MutationObserver(addTargetBadges).observe(hist,{childList:true,subtree:true});
 const board=$('v55PlanBoard');if(board)new MutationObserver(dietEditor).observe(board,{childList:true,subtree:true});
 setTimeout(()=>{addTargetBadges();dietEditor();showSavedDiets();cleanDailyScreens()},700);
}
function cleanDailyScreens(){
 const hideBlock=el=>{if(el)el.style.display='none'};
 hideBlock($('v51history'));
 if($('v51Workout')){
  const h=[...$('v51Workout').querySelectorAll('h3')].find(x=>/Saved Multi-Set Workouts/i.test(x.textContent));
  if(h)hideBlock(h);
 }
 hideBlock($('workoutList')?.closest('.card'));
 hideBlock($('s52Log')?.closest('.s52item'));
 hideBlock($('foodList')?.closest('.card'));
 hideBlock($('waterList')?.closest('.card'));
}
function init(){mountLibrary();mountCalendar();cleanDailyScreens();watch();document.querySelectorAll('#about .pill').forEach(x=>{if(/VERSION/i.test(x.textContent))x.textContent='VERSION 7.1 · WORKOUT CALENDAR + MUSCLE LIBRARY + DIET EDITOR'});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(init,450));else setTimeout(init,450);
})();
