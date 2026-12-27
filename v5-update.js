/* SK FIT PRO V5.0 add-on — keeps existing app and its localStorage data intact */
(() => {
  'use strict';
  const KEY='skfitpro_v5_addon';
  const read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{workouts:[],foods:[],profile:null,plan:[]}}catch(e){return {workouts:[],foods:[],profile:null,plan:[]}}};
  let state=read(), editWorkout=null, editFood=null;
  const save=()=>localStorage.setItem(KEY,JSON.stringify(state));
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const $=id=>document.getElementById(id);
  const today=()=>new Date().toISOString().slice(0,10);
  const style=document.createElement('style');
  style.textContent=`
  .v5box{background:#1b1d22;border:1px solid #41444c;border-radius:15px;padding:14px;margin:12px 0;color:#f7f7f8}
  .v5grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
  .v5box label{display:block;font-size:12px;color:#c4c6cc;margin-top:7px}
  .v5box input,.v5box select,.v5box textarea{width:100%;background:#111216;color:#fff;border:1px solid #454954;border-radius:9px;padding:10px;margin:4px 0 8px}
  .v5set{display:grid;grid-template-columns: .7fr 1fr 1fr auto;gap:6px;align-items:center;margin:7px 0}
  .v5set input{min-width:0;margin:0}.v5small{font-size:11px;color:#b7bac2}.v5item{background:#24272e;padding:10px;border-radius:10px;margin:8px 0}
  .v5actions{display:flex;gap:7px;flex-wrap:wrap;margin-top:8px}.v5actions button{padding:8px 10px}
  .v5danger{background:#662626!important}.v5accent{color:#ff7777}
  @media(max-width:360px){.v5set{grid-template-columns:.6fr 1fr 1fr}.v5set button{grid-column:1/-1}}
  `;
  document.head.appendChild(style);

  function addWorkoutUI(){
    const section=$('workout'); if(!section||$('v5Workout'))return;
    const box=document.createElement('div');box.className='v5box';box.id='v5Workout';
    box.innerHTML=`<h3>V5.0 · Multi-Set Workout Tracker</h3>
      <p class="v5small">हर सेट का वजन और reps अलग सेव होंगे। पुराने Workout रिकॉर्ड को नहीं छेड़ा जाएगा।</p>
      <label>Date</label><input type="date" id="v5wDate" value="${today()}">
      <label>Exercise name</label><input id="v5wName" placeholder="e.g. Flat Bench Press">
      <div class="v5small">Set · Weight (kg) · Reps</div><div id="v5sets"></div>
      <div class="v5actions"><button type="button" id="v5addSet">+ Add set</button><button type="button" id="v5saveWorkout">Save exercise</button><button type="button" class="secondary" id="v5cancelWorkout" style="display:none">Cancel edit</button></div>
      <hr><h3>V5.0 Workout History</h3><div id="v5workoutHistory"></div>`;
    const oldForm=section.querySelector('.card:has(#wDate)')||section.querySelector('#wDate')?.closest('.card');
    if(oldForm)oldForm.after(box);else section.appendChild(box);
    $('v5addSet').onclick=()=>addSet();
    $('v5saveWorkout').onclick=saveWorkout;
    $('v5cancelWorkout').onclick=()=>resetWorkout();
    addSet();renderWorkouts();
  }
  function addSet(weight='',reps=''){
    const wrap=$('v5sets');if(!wrap)return;
    const n=wrap.children.length+1, row=document.createElement('div');row.className='v5set';
    row.innerHTML=`<span class="v5small">Set ${n}</span><input type="number" min="0" step=".5" placeholder="kg" value="${weight}"><input type="number" min="0" placeholder="Reps" value="${reps}"><button type="button" class="v5danger">×</button>`;
    row.querySelector('button').onclick=()=>{row.remove();renumberSets()};wrap.appendChild(row);
  }
  function renumberSets(){[...$('v5sets').children].forEach((r,i)=>r.firstElementChild.textContent='Set '+(i+1))}
  function resetWorkout(){editWorkout=null;$('v5wName').value='';$('v5wDate').value=today();$('v5sets').innerHTML='';addSet();$('v5saveWorkout').textContent='Save exercise';$('v5cancelWorkout').style.display='none'}
  function saveWorkout(){
    const name=$('v5wName').value.trim();if(!name)return alert('Exercise name लिखो।');
    const sets=[...$('v5sets').children].map(r=>({weight:Number(r.children[1].value)||0,reps:Number(r.children[2].value)||0})).filter(s=>s.weight||s.reps);
    if(!sets.length)return alert('कम से कम एक set में वजन या reps भरो।');
    const item={id:editWorkout||Date.now(),date:$('v5wDate').value||today(),name,sets};
    const i=state.workouts.findIndex(x=>x.id===editWorkout);if(i>=0)state.workouts[i]=item;else state.workouts.unshift(item);
    save();resetWorkout();renderWorkouts();
  }
  function renderWorkouts(){
    const host=$('v5workoutHistory');if(!host)return;
    host.innerHTML=state.workouts.length?state.workouts.map(x=>`<div class="v5item"><b>${esc(x.name)}</b><div class="v5small">${esc(x.date)} · ${x.sets.length} sets</div><div>${x.sets.map((s,i)=>`Set ${i+1}: ${s.weight} kg × ${s.reps} reps`).join(' &nbsp; | &nbsp; ')}</div><div class="v5actions"><button class="secondary" data-edit="${x.id}">Edit</button><button class="v5danger" data-del="${x.id}">Delete</button></div></div>`).join(''):'<p class="v5small">अभी कोई V5 workout सेव नहीं है।</p>';
    host.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{const x=state.workouts.find(z=>z.id==b.dataset.edit);if(!x)return;editWorkout=x.id;$('v5wName').value=x.name;$('v5wDate').value=x.date;$('v5sets').innerHTML='';x.sets.forEach(s=>addSet(s.weight,s.reps));$('v5saveWorkout').textContent='Update exercise';$('v5cancelWorkout').style.display='inline-block';$('v5Workout').scrollIntoView({behavior:'smooth'})});
    host.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{if(confirm('यह workout delete करें?')){state.workouts=state.workouts.filter(z=>z.id!=b.dataset.del);save();renderWorkouts()}});
  }

  function addDietUI(){
    const section=$('recipes');if(!section||$('v5Diet'))return;
    const box=document.createElement('div');box.className='v5box';box.id='v5Diet';
    box.innerHTML=`<h3>V5.0 · Personal Calorie Calculator</h3>
      <p class="v5small">Mifflin-St Jeor formula से अनुमान। Gender और activity के अनुसार maintenance calories निकलेंगी।</p>
      <div class="v5grid">
       <div><label>Age (years)</label><input id="v5age" type="number" min="18" max="100" placeholder="25"></div>
       <div><label>Gender</label><select id="v5gender"><option value="male">Male</option><option value="female">Female</option></select></div>
       <div><label>Current weight (kg)</label><input id="v5weight" type="number" step=".1" placeholder="90"></div>
       <div><label>Target weight (kg)</label><input id="v5target" type="number" step=".1" placeholder="85"></div>
       <div><label>Height (cm)</label><input id="v5height" type="number" placeholder="175"></div>
       <div><label>Exercise days/week</label><select id="v5days"><option value="1.2">0–1 · Beginner</option><option value="1.375">2–3 · Light</option><option value="1.55" selected>3–5 · Intermediate</option><option value="1.725">6–7 · Advanced</option><option value="1.9">Hard training + active job</option></select></div>
      </div><button type="button" id="v5calc">Calculate my calories</button><div id="v5calResult"></div>
      <hr><h3>V5.0 · Editable Meal Plan</h3><p class="v5small">नीचे meal, food और portion अपनी जरूरत के अनुसार बदलकर सेव कर सकते हो।</p>
      <div id="v5mealEditor"></div><div class="v5actions"><button type="button" id="v5addMeal">+ Add meal</button><button type="button" id="v5savePlan">Save meal plan</button></div>`;
    section.insertBefore(box,section.firstChild);
    if(state.profile){for(const [k,v] of Object.entries(state.profile)){const el=$('v5'+k);if(el)el.value=v}}
    $('v5calc').onclick=calculate;
    $('v5addMeal').onclick=()=>addMeal();
    $('v5savePlan').onclick=()=>{state.plan=[...$('v5mealEditor').children].map(r=>({meal:r.children[0].value,food:r.children[1].value,portion:r.children[2].value}));save();alert('Meal plan saved.')};
    if(state.plan.length)state.plan.forEach(m=>addMeal(m));else [{meal:'Breakfast',food:'Eggs + whole-wheat roti',portion:'2 eggs + 2 rotis'},{meal:'Lunch',food:'Dal + chicken/paneer + roti',portion:'1 bowl dal + 120 g protein + 2 rotis'},{meal:'Snack',food:'Curd + roasted chana',portion:'150 g curd + 30 g chana'},{meal:'Dinner',food:'Rice + sabzi + protein',portion:'150 g cooked rice + 120 g protein'}].forEach(m=>addMeal(m));
  }
  function calculate(){
    const age=+$('v5age').value,w=+$('v5weight').value,h=+$('v5height').value;
    if(!age||!w||!h)return alert('Age, weight और height भरो।');
    const gender=$('v5gender').value,activity=+$('v5days').value,target=+$('v5target').value||w;
    const bmr=10*w+6.25*h-5*age+(gender==='male'?5:-161),maint=Math.round(bmr*activity);
    const loss=Math.max(1200,maint-400),gain=maint+250;
    state.profile={age,gender,weight:w,target,height:h,days:activity};save();
    $('v5calResult').innerHTML=`<div class="v5item"><b>Estimated daily calories</b><div>Maintenance: <b>${maint} kcal</b></div><div>Weight loss: <b>${loss} kcal</b></div><div>Weight gain: <b>${gain} kcal</b></div><p class="v5small">Target weight: ${target} kg · BMR: ${Math.round(bmr)} kcal. ये estimates हैं, medical prescription नहीं। बहुत कम calories पर न जाएँ।</p></div>`;
  }
  function addMeal(m={meal:'Meal',food:'',portion:''}){const r=document.createElement('div');r.className='v5item v5grid';r.innerHTML=`<div><label>Meal</label><input value="${esc(m.meal)}"></div><div><label>Food</label><input value="${esc(m.food)}"></div><div><label>Portion / quantity</label><input value="${esc(m.portion)}"></div><div class="v5actions"><button type="button" class="v5danger">Remove</button></div>`;r.querySelector('button').onclick=()=>r.remove();$('v5mealEditor').appendChild(r)}

  function addFoodUI(){
    const section=$('diet');if(!section||$('v5Food'))return;
    const box=document.createElement('div');box.className='v5box';box.id='v5Food';
    box.innerHTML=`<h3>V5.0 · Quick Food Log (photo or manual)</h3>
      <label>Food name</label><input id="v5fName" placeholder="e.g. 2 boiled eggs">
      <label>Food photo (optional)</label><input id="v5fPhoto" type="file" accept="image/*" capture="environment">
      <div class="v5grid"><div><label>Quantity</label><input id="v5fQty" placeholder="2 eggs / 150 g"></div><div><label>Calories</label><input id="v5fCal" type="number" min="0"></div><div><label>Protein (g)</label><input id="v5fP" type="number" min="0" step=".1"></div><div><label>Carbs (g)</label><input id="v5fC" type="number" min="0" step=".1"></div><div><label>Fat (g)</label><input id="v5fF" type="number" min="0" step=".1"></div></div>
      <button type="button" id="v5fSave">Save food</button><hr><h3>V5.0 Food History</h3><div id="v5foodHistory"></div>`;
    const old=$('foodList')?.closest('.card');if(old)old.after(box);else section.appendChild(box);
    $('v5fSave').onclick=saveFood;renderFoods();
  }
  function saveFood(){
    const name=$('v5fName').value.trim();if(!name)return alert('Food name लिखो।');
    const f=$('v5fPhoto').files[0],record={id:editFood||Date.now(),date:today(),name,qty:$('v5fQty').value,cal:+$('v5fCal').value||0,p:+$('v5fP').value||0,c:+$('v5fC').value||0,f:+$('v5fF').value||0,photo:''};
    const finish=()=>{const i=state.foods.findIndex(x=>x.id===editFood);if(i>=0)state.foods[i]=record;else state.foods.unshift(record);editFood=null;save();['v5fName','v5fQty','v5fCal','v5fP','v5fC','v5fF','v5fPhoto'].forEach(id=>$(id).value='');$('v5fSave').textContent='Save food';renderFoods()};
    if(f){if(f.size>1200000)return alert('Photo 1.2 MB से छोटी चुनें।');const reader=new FileReader();reader.onload=()=>{record.photo=reader.result;finish()};reader.readAsDataURL(f)}else finish();
  }
  function renderFoods(){
    const host=$('v5foodHistory');if(!host)return;
    host.innerHTML=state.foods.length?state.foods.map(x=>`<div class="v5item">${x.photo?`<img src="${x.photo}" style="width:100%;max-height:130px;object-fit:cover;border-radius:8px">`:''}<b>${esc(x.name)}</b><div class="v5small">${esc(x.date)} · ${esc(x.qty)} · ${x.cal} kcal · P ${x.p} g · C ${x.c} g · F ${x.f} g</div><div class="v5actions"><button class="secondary" data-foodedit="${x.id}">Edit</button><button class="v5danger" data-fooddel="${x.id}">Delete</button></div></div>`).join(''):'<p class="v5small">अभी कोई V5 food entry नहीं है।</p>';
    host.querySelectorAll('[data-foodedit]').forEach(b=>b.onclick=()=>{const x=state.foods.find(z=>z.id==b.dataset.foodedit);editFood=x.id;$('v5fName').value=x.name;$('v5fQty').value=x.qty;$('v5fCal').value=x.cal;$('v5fP').value=x.p;$('v5fC').value=x.c;$('v5fF').value=x.f;$('v5fSave').textContent='Update food';$('v5Food').scrollIntoView({behavior:'smooth'})});
    host.querySelectorAll('[data-fooddel]').forEach(b=>b.onclick=()=>{if(confirm('Food entry delete करें?')){state.foods=state.foods.filter(z=>z.id!=b.dataset.fooddel);save();renderFoods()}});
  }

  function addLogo(){
    const brand=document.querySelector('header .brand');if(!brand||brand.querySelector('.v5logo'))return;
    const img=document.createElement('img');img.className='v5logo';img.src='./assets/sk-fit-pro-v5-logo.png';img.alt='SK FIT PRO logo';img.style.cssText='width:52px;height:52px;object-fit:contain;border-radius:10px';brand.prepend(img);
  }

  function addReal3D(){
    const host=$('anatomy3d'); if(!host || $('v5Real3D')) return;
    const wrap=document.createElement('div');wrap.id='v5Real3D';wrap.className='v5box';
    wrap.innerHTML=`<h3>V5.0 · Interactive Human Anatomy 3D</h3>
      <p class="v5small">Real human anatomy model · rotate 360° · zoom · select individual muscles and structures. Use the viewer's layer controls to inspect skin, muscles and deeper anatomy.</p>
      <div style="position:relative;width:100%;height:min(78vh,720px);min-height:520px;background:#101216;border:1px solid #454954;border-radius:12px;overflow:hidden">
        <iframe title="SK FIT PRO interactive 3D human anatomy" src="https://robin38n.github.io/human-muscle-rig/" loading="lazy" allow="fullscreen; xr-spatial-tracking" referrerpolicy="strict-origin-when-cross-origin" style="width:100%;height:100%;border:0;background:#101216"></iframe>
      </div>
      <p class="v5small">Model credit: human-muscle-rig © Robin Neubauer; adapted from BodyParts3D. CC BY 4.0. The interactive viewer is hosted by the model author and needs an internet connection.</p>
      <div class="v5actions"><a href="https://robin38n.github.io/human-muscle-rig/" target="_blank" rel="noopener" style="color:#ff7777">Open 3D viewer full screen ↗</a></div>`;
    host.innerHTML='';host.appendChild(wrap);
  }

  function init(){addLogo();addReal3D();addWorkoutUI();addDietUI();addFoodUI();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
  // Retry briefly for apps that create the anatomy viewer after their own startup.
  let retries=0;const retry=setInterval(()=>{if($('anatomy3d')&&!$('v5Real3D'))addReal3D();if(++retries>=12)clearInterval(retry)},500);
})();
