/* SK FIT PRO 5.5 — Global Recipes, Custom Recipe Builder, Multi-day Diet, Checklist, PDF & QR
   Free online recipe discovery uses TheMealDB public test API (availability/rate limits may vary).
   Keeps existing skfitpro_v1 and skfitpro_v5_addon data untouched. */
(function(){
'use strict';
const APP_URL='https://sahidsaiyad1463-dotcom.github.io/sk-fit-pro-/';
const STORE='skfitpro_v5_5';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const localDate=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const getStore=()=>{try{return JSON.parse(localStorage.getItem(STORE)||'{}')}catch(e){return {}}};
const putStore=x=>localStorage.setItem(STORE,JSON.stringify(x));
const db5=getStore();
const styles=document.createElement('style');
styles.textContent=`
.v55{background:#191c22;color:#f7f7f8;border:1px solid #3b414c;border-radius:14px;padding:13px;margin:12px 0}
.v55 h3,.v55 h4{margin:5px 0 9px}.v55 p{line-height:1.5}
.v55 .muted{color:#aeb7c4;font-size:12px;line-height:1.5}
.v55 input,.v55 select,.v55 textarea{width:100%;box-sizing:border-box;background:#101318;color:#fff;border:1px solid #454d59;border-radius:9px;padding:10px;margin:4px 0 8px}
.v55 button,.v55 .v55btn{background:#b42332;color:#fff;border:0;border-radius:9px;padding:10px 12px;font-weight:650;cursor:pointer;display:inline-block;text-decoration:none;margin:4px 4px 4px 0}
.v55 button.secondary{background:#343b46}.v55 button:disabled{opacity:.55}
.v55 .v55grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.v55 .v55card{background:#242a33;border:1px solid #39414c;border-radius:11px;padding:10px;margin:8px 0}
.v55 .v55row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:space-between}
.v55 .v55chips{display:flex;gap:6px;flex-wrap:wrap}.v55 .v55chips button{background:#343b46}
.v55 .v55chips button.active{background:#b42332}
.v55 .v55img{width:100%;max-height:180px;object-fit:cover;border-radius:9px;margin:6px 0}
.v55 .v55macro{font-size:12px;color:#dbe3ee;background:#303844;border-radius:8px;padding:8px;margin:7px 0}
.v55 .v55steps li{margin:5px 0;line-height:1.45}.v55 .v55small{font-size:11px;color:#aeb7c4}
.v55 .v55check{display:flex;gap:8px;align-items:flex-start;padding:8px;background:#252b34;border-radius:8px;margin:6px 0}
.v55 .v55check input{width:auto;margin:2px 0}.v55 .v55qr{width:190px;height:190px;max-width:100%;background:white;padding:8px;border-radius:10px}
@media(max-width:390px){.v55 .v55grid{grid-template-columns:1fr}}
`;
document.head.appendChild(styles);
function mount(){
 const recipesPage=$('recipes');
 if(recipesPage&&!$('v55RecipeHub')){
  const host=recipesPage.querySelector('#recipeGrid')?.parentElement || recipesPage;
  const hub=document.createElement('div');hub.className='v55';hub.id='v55RecipeHub';
  hub.innerHTML=`
   <div class="v55row"><h3>🌍 Global Recipe Finder</h3><span class="v55small">Free online search · Internet required</span></div>
   <p class="muted">Search recipe names or ingredients. Local recipes remain below. Online results come from a free public recipe database; availability and coverage depend on that service.</p>
   <div class="v55chips" id="v55Type"><button class="active" data-kind="all">All</button><button data-kind="veg">Veg</button><button data-kind="nonveg">Non-Veg</button></div>
   <label>Recipe or ingredient name</label><input id="v55Query" placeholder="Paneer butter masala, Afghani chicken, mutton curry...">
   <div class="v55row"><button id="v55Search">Search online recipes</button><button class="secondary" id="v55Popular">Popular recipes</button></div>
   <div class="v55chips" id="v55Categories"></div><div class="muted" id="v55Status"></div><div id="v55Results"></div>
   <hr style="border-color:#39414c;margin:14px 0">
   <h3>🧑‍🍳 Customize Your Recipe</h3><p class="muted">Select ingredients you have. Nutrition is an approximate ingredient-based estimate; suggested combinations are ideas, not verified traditional recipes.</p>
   <label>Choose ingredients</label><select id="v55Ingredient" multiple size="6">
    <option>Egg</option><option>Egg white</option><option>Paneer</option><option>Chicken</option><option>Mutton</option><option>Fish</option><option>Tofu</option><option>Milk</option><option>Curd</option><option>Onion</option><option>Tomato</option><option>Capsicum</option><option>Spinach</option><option>Potato</option><option>Rice</option><option>Oats</option><option>Dal</option><option>Chickpeas</option><option>Cooking oil</option><option>Butter</option>
   </select>
   <div class="v55grid"><div><label>Extra ingredient (optional)</label><input id="v55Extra" placeholder="e.g. garlic, mushroom"></div><div><label>Serving count</label><input id="v55Servings" type="number" min="1" max="12" value="1"></div></div>
   <button id="v55Suggest">Suggest recipes</button><div id="v55Suggestions"></div>
  `;
  host.insertBefore(hub,host.querySelector('#recipeGrid')||null);
  $('v55Search').onclick=()=>searchOnline();
  $('v55Query').addEventListener('keydown',e=>{if(e.key==='Enter')searchOnline()});
  $('v55Popular').onclick=()=>searchOnline('chicken');
  $('v55Type').querySelectorAll('button').forEach(b=>b.onclick=()=>{activeKind=b.dataset.kind;$('v55Type').querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));renderOnline(lastResults)});
  $('v55Suggest').onclick=suggestCustom;
  loadCategories();
 }
 const planner=$('s52Planner');
 if(planner&&!$('v55DietDuration')){
  const box=document.createElement('div');box.className='v55';box.id='v55DietDuration';
  box.innerHTML=`<h3>📅 Multi-day Diet Programme</h3><p class="muted">पहले ऊपर अपना calorie target calculate करें। फिर अवधि चुनकर दिन-वार meal plan बनाएँ।</p>
   <div class="v55grid"><div><label>Plan duration</label><select id="v55Days"><option value="7">7 days</option><option value="15">15 days</option><option value="17">17 days</option><option value="30" selected>30 days</option><option value="custom">Custom days</option></select></div><div><label>Custom days (if selected)</label><input id="v55CustomDays" type="number" min="1" max="90" value="21"></div></div>
   <button id="v55BuildPlan">Build my day-wise plan</button><button class="secondary" id="v55PrintPlan">Save / Print PDF</button><button class="secondary" id="v55Notify">Enable diet notifications</button>
   <div id="v55PlanBoard"></div>`;
  planner.appendChild(box);
  $('v55BuildPlan').onclick=buildDiet;
  $('v55PrintPlan').onclick=printDiet;
  $('v55Notify').onclick=enableDietNotifications;
 }
 const about=$('about');
 if(about&&!$('v55About')){
  const card=about.querySelector('.about-center')||about;
  const box=document.createElement('div');box.className='v55';box.id='v55About';
  box.innerHTML=`<h3>Share SK FIT PRO</h3><p class="muted">Scan this QR code to open the app. Then use Chrome menu → Install app / Add to Home screen.</p>
   <div style="text-align:center"><img class="v55qr" alt="SK FIT PRO app QR code" src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(APP_URL)}"><p><a class="v55btn" href="${APP_URL}" target="_blank" rel="noopener">Open SK FIT PRO</a><button id="v55Copy">Copy app link</button></p></div>`;
  card.appendChild(box);$('v55Copy').onclick=()=>{if(navigator.clipboard?.writeText)navigator.clipboard.writeText(APP_URL).then(()=>alert('App link copied')).catch(()=>prompt('Copy app link',APP_URL));else prompt('Copy app link',APP_URL)};
 }
 document.querySelectorAll('#about .pill').forEach(x=>{if(/VERSION/i.test(x.textContent))x.textContent='VERSION 5.5 · GLOBAL RECIPES + DIET PRO'});
}
let activeKind='all',lastResults=[];
const api='https://www.themealdb.com/api/json/v1/1/';
async function apiGet(path){const r=await fetch(api+path);if(!r.ok)throw new Error('Recipe service not available');return r.json()}
function isVeg(m){
 const s=JSON.stringify(m).toLowerCase();
 return !/\b(chicken|mutton|lamb|beef|pork|fish|salmon|tuna|prawn|shrimp|crab|lobster|turkey|duck|bacon|ham|sausage|anchovy|squid|octopus)\b/.test(s);
}
function matchKind(m){return activeKind==='all'||(activeKind==='veg'?isVeg(m):!isVeg(m))}
async function loadCategories(){
 const host=$('v55Categories');if(!host)return;
 try{const data=await apiGet('categories.php');const cats=(data.categories||[]).slice(0,18);host.innerHTML=cats.map(c=>`<button data-cat="${esc(c.strCategory)}">${esc(c.strCategory)}</button>`).join('');
 host.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>searchCategory(b.dataset.cat));
 }catch(e){host.textContent='Categories could not load. Use recipe name search.'}
}
async function searchCategory(cat){
 $('v55Status').textContent='Loading '+cat+' recipes…';
 try{const data=await apiGet('filter.php?c='+encodeURIComponent(cat));const ids=(data.meals||[]).slice(0,16);const details=await Promise.all(ids.slice(0,8).map(x=>apiGet('lookup.php?i='+x.idMeal)));lastResults=details.map(x=>x.meals?.[0]).filter(Boolean);renderOnline(lastResults);$('v55Status').textContent=`${lastResults.length} recipes loaded from ${cat}.`; }
 catch(e){$('v55Status').textContent='Could not load this category. Try another search.'}
}
async function searchOnline(term){
 const q=(term||$('v55Query').value||'').trim();if(!q){$('v55Status').textContent='Enter a recipe or ingredient name first.';return}
 $('v55Query').value=q;$('v55Status').textContent='Searching free online recipe database…';$('v55Results').innerHTML='';
 try{
  const [byName,byIngredient]=await Promise.allSettled([apiGet('search.php?s='+encodeURIComponent(q)),apiGet('filter.php?i='+encodeURIComponent(q.replace(/\s+/g,'_')))]);
  let list=[];
  if(byName.status==='fulfilled')list=list.concat(byName.value.meals||[]);
  if(byIngredient.status==='fulfilled'){
   const ids=(byIngredient.value.meals||[]).slice(0,10);
   const details=await Promise.all(ids.map(x=>apiGet('lookup.php?i='+x.idMeal).catch(()=>({meals:[]}))));
   list=list.concat(details.map(x=>x.meals?.[0]).filter(Boolean));
  }
  const seen=new Set();lastResults=list.filter(m=>m&&!seen.has(m.idMeal)&&seen.add(m.idMeal));
  renderOnline(lastResults);$('v55Status').textContent=lastResults.length?`${lastResults.length} matching online recipes found. Search another term for more results.`:'No online match found. Try a shorter name, English spelling, or ingredient.';
 }catch(e){$('v55Status').textContent='Internet recipe search is unavailable right now. Check your connection and try again.'}
}
function renderOnline(items){
 const host=$('v55Results');if(!host)return;
 const arr=(items||[]).filter(matchKind);
 host.innerHTML=(arr.length?arr.map((m,i)=>`<div class="v55card"><div class="v55row"><b>${esc(m.strMeal)}</b><span class="v55small">${isVeg(m)?'VEG':'NON-VEG'} · ${esc(m.strArea||'Cuisine not listed')}</span></div>${m.strMealThumb?`<img class="v55img" src="${esc(m.strMealThumb)}" loading="lazy" alt="${esc(m.strMeal)}">`:''}<p class="v55small">${esc(m.strCategory||'Recipe')} · ${esc(m.strArea||'')}</p><button data-open="${i}">View recipe & nutrition</button></div>`).join(''):'<p class="muted">No matching recipe in the free database for this search/filter. Try Google Search below.</p>')+`<p><a class="v55btn" href="https://www.google.com/search?q=${encodeURIComponent(($('v55Query')?.value||'recipe')+' recipe ingredients method')}" target="_blank" rel="noopener">Search more recipes on Google</a></p>`;
 host.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>showRecipe(arr[+b.dataset.open]));
}
const nutrient={
 egg:[143,12.6,.7,9.5,0],paneer:[265,18.3,1.2,20.8,0],chicken:[165,31,0,3.6,0],mutton:[250,25,0,17,0],fish:[130,26,0,3,0],rice:[130,2.7,28.2,.3,.4],potato:[87,1.9,20.1,.1,1.8],tomato:[18,.9,3.9,.2,1.2],onion:[40,1.1,9.3,.1,1.7],spinach:[23,2.9,3.6,.4,2.2],milk:[61,3.2,4.8,3.3,0],curd:[61,3.5,4.7,3.3,0],oil:[884,0,0,100,0],dal:[116,7.9,20.1,.4,7.9],chickpea:[164,8.9,27.4,2.6,7.6],oats:[389,16.9,66.3,6.9,10.6],tofu:[76,8,1.9,4.8,.3]};
function estimate(m){
 let total=[0,0,0,0,0],used=0;
 for(let i=1;i<=20;i++){const name=(m['strIngredient'+i]||'').trim().toLowerCase();if(!name)continue;const measure=(m['strMeasure'+i]||'').toLowerCase();let grams=100;const mt=measure.match(/(\d+(?:\.\d+)?)/);if(mt){grams=+mt[1];if(/kg/.test(measure))grams*=1000;else if(/oz/.test(measure))grams*=28.35;else if(/lb/.test(measure))grams*=453.6;else if(/cup/.test(measure))grams*=150;else if(/tbsp/.test(measure))grams*=14;else if(/tsp/.test(measure))grams*=5;else if(/ml/.test(measure))grams*=1;else if(/g/.test(measure))grams=+mt[1];else grams*=50;}
  let key=Object.keys(nutrient).find(k=>name.includes(k));if(!key){if(/beef|lamb|pork/.test(name))key='mutton';else if(/prawn|shrimp/.test(name))key='fish';}
  if(key){const a=nutrient[key];a.forEach((v,j)=>total[j]+=v*grams/100);used++;}
 }
 return used?{cal:Math.round(total[0]),p:Math.round(total[1]*10)/10,c:Math.round(total[2]*10)/10,f:Math.round(total[3]*10)/10,fi:Math.round(total[4]*10)/10,used}:{cal:null,p:null,c:null,f:null,fi:null,used:0};
}
function showRecipe(m){
 const ing=[];for(let i=1;i<=20;i++){const n=(m['strIngredient'+i]||'').trim();if(n)ing.push(`${m['strMeasure'+i]||''} ${n}`.trim())}
 const steps=(m.strInstructions||'').replace(/\r/g,'').split(/\n+/).map(x=>x.trim()).filter(Boolean);
 const n=estimate(m);const macro=n.used?`${n.cal} kcal · Protein ${n.p} g · Carbs ${n.c} g · Fat ${n.f} g · Fiber ${n.fi} g`:'Nutrition estimate unavailable for this ingredient list.';
 const youtube=m.strYoutube||('https://www.youtube.com/results?search_query='+encodeURIComponent(m.strMeal+' recipe how to cook'));
 const detail=$('recipeDetail');if(!detail)return;
 detail.innerHTML=`<div class="v55" id="v55RecipeDetail"><div class="v55row"><h3>${esc(m.strMeal)}</h3><span class="v55small">${isVeg(m)?'VEG':'NON-VEG'}</span></div>${m.strMealThumb?`<img class="v55img" src="${esc(m.strMealThumb)}" alt="${esc(m.strMeal)}">`:''}<p class="v55macro">${macro}</p><p class="v55small">Nutrition is an approximate estimate from ingredients recognized by the app. It is not a laboratory value and may omit ingredients or cooking oil.</p><h4>Ingredients</h4><ul>${ing.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h4>How to prepare</h4><ol class="v55steps">${steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><p><a class="v55btn" href="${esc(youtube)}" target="_blank" rel="noopener">▶ Watch on YouTube</a>${m.strSource?` <a class="v55btn" href="${esc(m.strSource)}" target="_blank" rel="noopener">Original source</a>`:''}</p><button id="v55AddRecipe" class="secondary">Add recipe to food log</button></div>`;
 $('v55AddRecipe').onclick=()=>{
  if(typeof db==='undefined'||typeof save!=='function'){alert('Food log is not available.');return}
  db.foods.unshift({id:Date.now(),date:localDate(),name:m.strMeal,qty:'1 recipe serving',meal:'Lunch',cal:n.cal||0,protein:n.p||0,carbs:n.c||0,fat:n.f||0,fiber:n.fi||0,source:'Online recipe; approximate nutrition'});
  save();alert('Recipe added to today’s food log. Please verify nutrition and portion size.');
 };
 detail.scrollIntoView({behavior:'smooth',block:'start'});
}
function suggestCustom(){
 const chosen=[...$('v55Ingredient').selectedOptions].map(x=>x.value);const extra=$('v55Extra').value.trim();if(extra)chosen.push(extra);
 if(!chosen.length){$('v55Suggestions').innerHTML='<p class="muted">Choose at least one ingredient.</p>';return}
 const s=chosen.join(' ').toLowerCase();const ideas=[];
 const add=(name,goal,method)=>ideas.push({name,goal,method});
 if(/egg/.test(s)&&/paneer/.test(s))add('Paneer Egg Bhurji','High-protein meal','Cook onion and tomato with measured oil, crumble paneer, add beaten egg and cook thoroughly.');
 if(/egg/.test(s)&&/spinach/.test(s))add('Spinach Egg Omelette','High-protein breakfast','Wilt spinach, add beaten eggs and cook fully in a non-stick pan.');
 if(/chicken/.test(s)&&/rice/.test(s))add('Chicken Rice Bowl','Muscle-gain friendly when portioned','Cook chicken fully with spices; serve with cooked rice and vegetables.');
 if(/paneer/.test(s)&&/tomato/.test(s))add('Paneer Tomato Masala','Vegetarian protein meal','Cook onion-tomato masala, add spices and paneer; simmer until hot.');
 if(/dal|chickpea/.test(s)&&/spinach/.test(s))add('Dal Palak','Fiber-rich vegetarian meal','Cook dal, add chopped spinach and a measured cumin-garlic tempering.');
 if(/mutton/.test(s))add('Mutton Masala','Protein-containing main meal','Pressure-cook mutton with onion, tomato and spices until tender and fully cooked.');
 if(/fish/.test(s))add('Spiced Fish Curry','Protein-containing main meal','Cook onion-tomato gravy, add fish and simmer until opaque and fully cooked.');
 if(/oats/.test(s)&&/milk/.test(s))add('Milk Oats Bowl','Breakfast option','Simmer oats in milk; add fruit or nuts if available.');
 if(!ideas.length)add('Mixed Ingredient Stir-fry','Flexible meal idea','Chop selected vegetables and protein; cook safely with measured oil and spices.');
 const host=$('v55Suggestions');host.innerHTML=ideas.map(x=>`<div class="v55card"><b>${esc(x.name)}</b><p class="v55small">${esc(x.goal)}</p><p>${esc(x.method)}</p></div>`).join('');
}
const mealSets=[
 [['Breakfast','Oats with milk and banana',350,14,62,7],['Lunch','Chicken / paneer with roti and vegetables',600,40,60,20],['Snack','Curd and fruit',220,10,32,6],['Dinner','Dal, rice and salad',520,22,78,10]],
 [['Breakfast','Egg omelette and whole-wheat toast',330,22,32,13],['Lunch','Chicken / chickpea rice bowl',590,38,68,16],['Snack','Roasted chana and fruit',230,10,35,5],['Dinner','Paneer / tofu with vegetables and roti',540,28,52,22]],
 [['Breakfast','Besan chilla with curd',340,18,42,11],['Lunch','Fish / dal curry with rice',570,35,65,14],['Snack','Milk and banana',220,9,35,6],['Dinner','Egg / paneer bhurji with roti',520,27,48,21]]
];
function buildDiet(){
 if(typeof db==='undefined')return alert('Diet planner data is not ready.');
 const days=$('v55Days').value==='custom'?Math.max(1,Math.min(90,Number($('v55CustomDays').value)||1)):Number($('v55Days').value);
 const cal=Number(db.smartProfile?.calories||db.goals?.cal||2200);
 const factor=cal/1700;
 const plan={created:localDate(),days,cal,items:[]};
 for(let d=0;d<days;d++){const set=mealSets[Math.floor(d/2)%mealSets.length];set.forEach((m,j)=>plan.items.push({day:d+1,meal:m[0],name:m[1],cal:Math.round(m[2]*factor),p:Math.round(m[3]*factor),c:Math.round(m[4]*factor),f:Math.round(m[5]*factor),id:`${d+1}-${j}`}))}
 db5.plan=plan;db5.done=db5.done||{};putStore(db5);renderDiet();
}
function renderDiet(){
 const host=$('v55PlanBoard');if(!host)return;const p=db5.plan;if(!p){host.innerHTML='<p class="muted">Calculate your targets above, then build a multi-day plan.</p>';return}
 let done=0;const html=[];
 for(let d=1;d<=p.days;d++){
  const items=p.items.filter(x=>x.day===d);const dayDone=items.filter(x=>db5.done[x.id]).length;done+=dayDone;
  html.push(`<div class="v55card"><div class="v55row"><b>Day ${d} · ${dayDone}/${items.length} completed</b><span class="v55small">${items.reduce((a,x)=>a+x.cal,0)} kcal</span></div>${items.map(x=>`<label class="v55check"><input type="checkbox" data-check="${x.id}" ${db5.done[x.id]?'checked':''}><span><b>${esc(x.meal)}:</b> ${esc(x.name)}<br><span class="v55small">${x.cal} kcal · P ${x.p}g · C ${x.c}g · F ${x.f}g</span></span></label>`).join('')}</div>`);
 }
 host.innerHTML=`<div class="v55macro"><b>Plan progress:</b> ${done}/${p.items.length} meals completed (${Math.round(done/p.items.length*100)}%) · ${p.days} days</div>${html.join('')}`;
 host.querySelectorAll('[data-check]').forEach(c=>c.onchange=()=>{db5.done[c.dataset.check]=c.checked;putStore(db5);renderDiet()});
}
function printDiet(){
 if(!db5.plan)return alert('First build a multi-day plan.');
 const p=db5.plan;const rows=p.items.map(x=>`<tr><td>Day ${x.day}</td><td>${esc(x.meal)}</td><td>${esc(x.name)}</td><td>${x.cal}</td><td>${x.p} g</td><td>${x.c} g</td><td>${x.f} g</td></tr>`).join('');
 const w=window.open('','_blank');if(!w)return alert('Allow pop-ups to save the PDF.');
 w.document.write(`<!doctype html><html><head><title>SK FIT PRO Diet Plan</title><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font:14px Arial;padding:20px;color:#111}h1{font-size:22px}table{width:100%;border-collapse:collapse}td,th{border:1px solid #aaa;padding:6px;text-align:left}small{color:#555}@media print{button{display:none}}</style></head><body><h1>SK FIT PRO · ${p.days}-Day Diet Plan</h1><p>Daily target: ${p.cal} kcal · Created: ${p.created}</p><table><thead><tr><th>Day</th><th>Meal</th><th>Food</th><th>kcal</th><th>Protein</th><th>Carbs</th><th>Fat</th></tr></thead><tbody>${rows}</tbody></table><p><small>Nutrition values are estimates. Adjust portions to actual needs and food labels. This plan is a general guide, not medical advice.</small></p><button onclick="window.print()">Print / Save as PDF</button></body></html>`);
 w.document.close();setTimeout(()=>w.print(),500);
}
async function enableDietNotifications(){
 if(!('Notification'in window))return alert('This browser does not support notifications.');
 const permission=await Notification.requestPermission();if(permission!=='granted')return alert('Notification permission was not granted.');
 const p=db5.plan;if(!p)return alert('Build a diet plan first.');
 const todayIndex=Math.floor((Date.now()-new Date(p.created+'T00:00:00').getTime())/86400000);
 const todayMeals=p.items.filter(x=>x.day===todayIndex+1);
 if(todayMeals.length) new Notification('SK FIT PRO · Today’s diet plan',{body:todayMeals.map(x=>x.meal+': '+x.name).join(' | ')});
 alert('Notifications enabled. Browser notifications are not guaranteed if Android closes or suspends the app. Use the app’s reminder settings too.');
}
function init(){
 mount();
 renderDiet();
 // After the existing planner calculates, show the duration controls as the next step.
 const gen=$('s52Generate');
 if(gen)gen.addEventListener('click',()=>setTimeout(()=>{if($('s52PlanOutput')?.textContent.trim())$('v55DietDuration')?.scrollIntoView({behavior:'smooth',block:'nearest'});},80));
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(init,250));else setTimeout(init,250);
})();
