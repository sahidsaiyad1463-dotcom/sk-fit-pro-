/* SK FIT PRO V7.4 — Meal portions, 10 alternatives per meal, and cooking recipes.
   Add-on only: does not replace V7.2/V7.3 authentication or user data. */
(()=>{'use strict';
const HOST_ID='v55PlanBoard';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mealData={
Breakfast:[
['Oats milk banana bowl','Oats 40 g + milk 200 ml + banana ½ (60 g)','Milk 200 ml; oats 40 g; banana 60 g; cinnamon ¼ tsp','0 ml','Heat milk, add oats and simmer 4–5 min. Top with sliced banana and cinnamon.','330 kcal · P 13 g · C 56 g · F 7 g'],
['Egg omelette + roti','2 whole eggs + 1 small roti (30 g flour)','Eggs 2; onion 20 g; tomato 30 g; oil 5 ml; atta 30 g','5 ml','Whisk eggs with chopped onion, tomato and spices. Cook in 1 tsp oil. Serve with one small roti.','330 kcal · P 17 g · C 25 g · F 17 g'],
['Egg-white bhurji','4 egg whites + 1 roti','Egg whites 4; onion 25 g; tomato 40 g; oil 5 ml; atta 30 g','5 ml','Sauté onion and tomato in 1 tsp oil. Add egg whites, salt and pepper; stir until fully set. Serve with roti.','260 kcal · P 20 g · C 25 g · F 6 g'],
['Besan chilla + curd','Besan 50 g + curd 100 g','Besan 50 g; curd 100 g; onion 20 g; coriander; oil 5 ml','5 ml','Mix besan with water, onion and spices. Make 2 thin chillas using 1 tsp oil. Serve with curd.','310 kcal · P 15 g · C 39 g · F 10 g'],
['Paneer bhurji toast','Paneer 75 g + whole-wheat bread 2 slices','Paneer 75 g; bread 2 slices; tomato 30 g; onion 20 g; oil 3 ml','3 ml','Crumble paneer. Cook onion and tomato with spices in a little oil, add paneer and cook 2 min. Serve with toast.','360 kcal · P 20 g · C 33 g · F 16 g'],
['Greek-style curd bowl','Thick curd 200 g + apple 100 g + almonds 10 g','Thick curd 200 g; apple 100 g; almonds 10 g; cinnamon','0 ml','Chop apple, mix into curd and top with chopped almonds and cinnamon.','260 kcal · P 13 g · C 30 g · F 10 g'],
['Moong dal chilla','Soaked moong 60 g dry + curd 80 g','Moong 60 g dry; ginger; coriander; oil 5 ml; curd 80 g','5 ml','Grind soaked moong with ginger and water. Make 2 chillas on a non-stick pan using 1 tsp oil. Serve with curd.','320 kcal · P 18 g · C 45 g · F 7 g'],
['Peanut banana toast','Bread 2 slices + peanut butter 15 g + banana ½','Whole-wheat bread 2 slices; peanut butter 15 g; banana 60 g','0 ml','Toast bread, spread measured peanut butter and add banana slices.','310 kcal · P 10 g · C 47 g · F 10 g'],
['Milk oats egg combo','Oats 30 g + milk 150 ml + 1 boiled egg','Oats 30 g; milk 150 ml; egg 1; cinnamon','0 ml','Simmer oats in milk until creamy. Boil egg separately and serve alongside.','300 kcal · P 16 g · C 34 g · F 11 g'],
['Idli sambar','Idli 3 small + sambar 180 ml','Idli 3 small (approx 120 g); sambar 180 ml; vegetables','0–5 ml in sambar','Steam idli. Heat sambar with vegetables; keep oil in the full sambar batch measured and minimal.','300 kcal · P 11 g · C 58 g · F 4 g']
],
Lunch:[
['Chicken curry + roti','Cooked chicken 120 g + 2 medium rotis + salad','Chicken breast 160 g raw; atta 60 g; onion 40 g; tomato 60 g; curd 30 g; ginger-garlic 10 g; spices','5 ml','Marinate chicken with curd, ginger-garlic and spices. Sauté onion-tomato in 1 tsp oil, add chicken and water; cover and cook until internal temperature reaches 74°C. Serve with 2 rotis and salad.','520 kcal · P 43 g · C 48 g · F 14 g'],
['Paneer curry + roti','Paneer 100 g + 2 rotis','Paneer 100 g; atta 60 g; onion 40 g; tomato 60 g; spices','5 ml','Cook onion and tomato with spices in 1 tsp oil. Add paneer cubes and a little water; simmer 4–5 min. Serve with 2 rotis.','560 kcal · P 24 g · C 52 g · F 25 g'],
['Fish curry rice','Fish 140 g + cooked rice 150 g','Fish 170 g raw; rice 150 g cooked; tomato 60 g; onion 30 g; spices','5 ml','Prepare onion-tomato gravy with 1 tsp oil. Add fish and simmer gently until opaque and fully cooked. Serve with measured rice.','470 kcal · P 34 g · C 45 g · F 12 g'],
['Dal rice + curd','Dal 200 g + rice 120 g cooked + curd 100 g','Cooked dal 200 g; rice 120 g; curd 100 g; cumin; garlic','5 ml','Heat dal. Make a small cumin-garlic tempering using 1 tsp oil, mix in and serve with rice and curd.','500 kcal · P 21 g · C 76 g · F 10 g'],
['Chole roti','Chole 180 g + 2 rotis','Cooked chickpeas 180 g; atta 60 g; onion 40 g; tomato 60 g; spices','5 ml','Cook onion-tomato masala in 1 tsp oil. Add boiled chickpeas and water; simmer 8–10 min. Serve with 2 rotis.','540 kcal · P 20 g · C 82 g · F 12 g'],
['Egg curry rice','2 eggs + rice 150 g cooked','Eggs 2; rice 150 g cooked; onion 40 g; tomato 60 g; spices','5 ml','Boil eggs. Prepare onion-tomato gravy with 1 tsp oil, add eggs and simmer 5 min. Serve with rice.','500 kcal · P 19 g · C 53 g · F 19 g'],
['Soya chunk masala','Soya chunks 45 g dry + 2 rotis','Soya chunks 45 g dry; atta 60 g; onion 40 g; tomato 60 g; spices','5 ml','Soak and squeeze soya chunks. Cook onion-tomato masala in 1 tsp oil, add chunks and simmer. Serve with 2 rotis.','490 kcal · P 31 g · C 68 g · F 9 g'],
['Rajma rice','Rajma 180 g cooked + rice 130 g','Cooked kidney beans 180 g; rice 130 g cooked; tomato 50 g; onion 30 g','5 ml','Cook onion-tomato masala in 1 tsp oil. Add boiled rajma and simmer until thick. Serve with measured rice.','510 kcal · P 19 g · C 86 g · F 8 g'],
['Turkey/chicken mince bowl','Lean mince 120 g cooked + rice 120 g','Lean chicken mince 160 g raw; rice 120 g cooked; vegetables 100 g','5 ml','Cook mince with chopped vegetables, ginger-garlic and spices in 1 tsp oil until fully cooked. Serve over rice.','480 kcal · P 36 g · C 44 g · F 12 g'],
['Tofu vegetable rice','Tofu 160 g + rice 130 g cooked','Firm tofu 160 g; rice 130 g cooked; mixed vegetables 150 g; soy sauce 1 tsp','5 ml','Stir-fry tofu and vegetables in 1 tsp oil. Add a little soy sauce and water; serve with rice.','470 kcal · P 23 g · C 52 g · F 16 g']
],
Snacks:[
['Curd + fruit','Curd 150 g + apple 1 small','Curd 150 g; apple 120 g','0 ml','Wash and chop apple. Serve with plain curd.','180 kcal · P 6 g · C 29 g · F 5 g'],
['Roasted chana','Roasted chana 35 g','Roasted chana 35 g; optional lemon and chaat masala','0 ml','Measure 35 g roasted chana. Add lemon and a pinch of chaat masala if desired.','135 kcal · P 7 g · C 22 g · F 2 g'],
['Whey milk shake','Whey 1 scoop (30 g) + water or skim milk 150 ml','Whey 30 g; water or skim milk 150 ml','0 ml','Shake whey with water. If using milk, include its calories in the daily total.','125 kcal with water · P 24 g · C 3 g · F 2 g'],
['Boiled eggs','2 whole eggs','Eggs 2; black pepper; pinch salt','0 ml','Boil eggs until firm. Cool, peel and season lightly.','145 kcal · P 13 g · C 1 g · F 10 g'],
['Sprout chaat','Moong sprouts 120 g','Moong sprouts 120 g; onion 20 g; tomato 30 g; lemon','0 ml','Steam sprouts if preferred. Mix with chopped onion, tomato, lemon and spices.','125 kcal · P 9 g · C 22 g · F 1 g'],
['Milk + almonds','Milk 200 ml + almonds 8 g','Milk 200 ml; almonds 8 g','0 ml','Drink milk and eat measured almonds.','170 kcal · P 8 g · C 11 g · F 10 g'],
['Paneer cubes','Low-fat paneer 70 g','Low-fat paneer 70 g; pepper; lemon','0 ml','Cut paneer into cubes, add pepper and lemon. No frying needed.','130 kcal · P 14 g · C 4 g · F 6 g'],
['Banana + peanut','Banana 1 small + peanuts 10 g','Banana 90 g; peanuts 10 g','0 ml','Eat banana with a measured portion of peanuts.','145 kcal · P 3 g · C 25 g · F 5 g'],
['Buttermilk + chana','Unsweetened chaas 250 ml + roasted chana 20 g','Chaas 250 ml; roasted chana 20 g; roasted cumin','0 ml','Whisk curd with water, cumin and coriander for chaas. Serve with chana.','125 kcal · P 6 g · C 18 g · F 3 g'],
['Tuna/fish salad','Tuna in water 80 g or cooked fish 80 g','Tuna/fish 80 g; cucumber 80 g; tomato 50 g; lemon','0 ml','Drain tuna or use fully cooked chilled fish. Mix with chopped vegetables and lemon.','130 kcal · P 20 g · C 5 g · F 2 g']
],
Dinner:[
['Chicken + vegetables','Chicken 120 g cooked + vegetables 200 g','Chicken breast 160 g raw; mixed vegetables 200 g; spices; ginger-garlic','5 ml','Cook chicken with ginger-garlic and spices in 1 tsp oil. Add vegetables and a splash of water; cook through.','350 kcal · P 42 g · C 20 g · F 10 g'],
['Paneer bhurji + roti','Paneer 90 g + 1 medium roti','Paneer 90 g; atta 30 g; onion 25 g; tomato 40 g','5 ml','Cook onion and tomato in 1 tsp oil. Add crumbled paneer and spices; serve with 1 roti.','390 kcal · P 21 g · C 34 g · F 18 g'],
['Dal + vegetables + roti','Dal 180 g + 1 roti + vegetables 100 g','Dal 180 g cooked; atta 30 g; vegetables 100 g','5 ml','Heat dal with cumin and garlic tempering using 1 tsp oil. Serve with roti and cooked vegetables.','390 kcal · P 18 g · C 58 g · F 8 g'],
['Fish + salad + rice','Fish 120 g + rice 100 g cooked','Fish 150 g raw; rice 100 g cooked; salad 150 g; lemon','5 ml','Season fish and pan-cook with 1 tsp oil until opaque and fully cooked. Serve with rice and salad.','360 kcal · P 30 g · C 34 g · F 9 g'],
['Tofu stir-fry','Tofu 150 g + vegetables 200 g','Tofu 150 g; vegetables 200 g; garlic; soy sauce 1 tsp','5 ml','Stir-fry garlic, tofu and vegetables in 1 tsp oil. Add soy sauce and a splash of water.','330 kcal · P 21 g · C 22 g · F 16 g'],
['Egg bhurji + roti','2 eggs + 1 roti','Eggs 2; atta 30 g; onion 25 g; tomato 40 g','5 ml','Cook onion and tomato in 1 tsp oil. Add beaten eggs and stir until completely set. Serve with roti.','370 kcal · P 18 g · C 34 g · F 17 g'],
['Moong khichdi + curd','Khichdi 250 g + curd 100 g','Rice 30 g dry; moong dal 35 g dry; vegetables 80 g; curd 100 g','5 ml','Pressure-cook rice, moong and vegetables with water and spices. Finish with measured 1 tsp oil tempering; serve with curd.','390 kcal · P 16 g · C 62 g · F 8 g'],
['Soya vegetable curry','Soya chunks 35 g dry + vegetables 150 g','Soya chunks 35 g dry; vegetables 150 g; tomato 50 g; spices','5 ml','Soak and squeeze soya. Cook vegetables and tomato with spices in 1 tsp oil; add soya and simmer.','310 kcal · P 24 g · C 34 g · F 8 g'],
['Chickpea salad bowl','Chickpeas 130 g cooked + vegetables 150 g','Boiled chickpeas 130 g; cucumber 60 g; tomato 50 g; onion 20 g; lemon','0 ml','Mix boiled chickpeas with chopped vegetables, lemon and roasted cumin.','310 kcal · P 13 g · C 52 g · F 5 g'],
['Lean mince lettuce bowl','Lean chicken mince 110 g cooked + vegetables 180 g','Chicken mince 145 g raw; vegetables 180 g; lettuce; spices','5 ml','Cook mince with spices in 1 tsp oil until fully cooked. Add vegetables and serve in lettuce leaves.','320 kcal · P 32 g · C 17 g · F 11 g']
]};
function mealType(label){const s=label.toLowerCase();if(s.includes('breakfast'))return 'Breakfast';if(s.includes('lunch'))return 'Lunch';if(s.includes('snack'))return 'Snacks';return 'Dinner';}
function recipeHTML(item,idx){return `<div class="v74recipe"><b>${esc(item[0])}</b><p><b>Serving:</b> ${esc(item[1])}</p><p><b>Ingredients:</b> ${esc(item[2])}</p><p><b>Oil:</b> ${esc(item[3])}</p><p><b>How to make:</b> ${esc(item[4])}</p><p class="v74macro">${esc(item[5])}</p></div>`;}
function attach(){const host=document.getElementById(HOST_ID);if(!host)return;host.querySelectorAll('.v55check').forEach((row,i)=>{if(row.dataset.v74Ready)return;row.dataset.v74Ready='1';const b=document.createElement('button');b.type='button';b.className='v74open';b.textContent='PORTION · ALTERNATIVES · RECIPE';const panel=document.createElement('div');panel.className='v74panel';panel.hidden=true;const strong=row.querySelector('b');const label=strong?.textContent||'Meal';const type=mealType(label);const list=mealData[type];panel.innerHTML=`<div class="v74head"><b>${esc(type)} details</b><span>10 food choices</span></div><label class="v74label">Choose an alternative</label><select class="v74select">${list.map((x,j)=>`<option value="${j}">${j+1}. ${esc(x[0])} — ${esc(x[1])}</option>`).join('')}</select><div class="v74content">${recipeHTML(list[0],0)}</div><p class="v74note">Portions and nutrition are estimates for a general adult meal. Choose one option, not all 10. Adjust to your daily calorie target, allergies, health needs and actual food labels. Raw/cooked weights are specified where relevant.</p>`;b.onclick=()=>{panel.hidden=!panel.hidden;b.textContent=panel.hidden?'PORTION · ALTERNATIVES · RECIPE':'HIDE MEAL DETAILS';};panel.querySelector('select').onchange=e=>{panel.querySelector('.v74content').innerHTML=recipeHTML(list[Number(e.target.value)]);};row.insertAdjacentElement('afterend',b);b.insertAdjacentElement('afterend',panel);});}
function style(){if(document.getElementById('v74style'))return;const s=document.createElement('style');s.id='v74style';s.textContent=`.v74open{display:block;width:100%;margin:7px 0 8px;padding:10px;border:1px solid #9d3c48;border-radius:9px;background:#302127;color:#ffdce0;font-weight:800;font-size:12px}.v74panel{margin:0 0 12px;padding:12px;border:1px solid #48414a;border-radius:12px;background:#17191f;color:#f5f5f5}.v74panel[hidden]{display:none}.v74head{display:flex;justify-content:space-between;gap:8px;font-size:14px}.v74head span,.v74note{font-size:11px;color:#b8bbc4}.v74label{display:block;margin:12px 0 5px;font-size:12px;color:#ddd}.v74select{width:100%;padding:11px;border-radius:8px;border:1px solid #555;background:#24272e;color:#fff}.v74recipe{margin-top:12px;padding:11px;border-radius:9px;background:#24272e;font-size:13px;line-height:1.55}.v74recipe p{margin:7px 0}.v74macro{color:#ffd1d6;font-weight:700}.v74note{line-height:1.5;margin:10px 0 0}`;document.head.appendChild(s);}
function updateVersion(){
 document.querySelectorAll('#about .pill').forEach(el=>{
  if(/VERSION\s*7\./i.test(el.textContent) &&
     el.textContent !== 'VERSION 7.4 · MEAL & RECIPE PLANNER'){
   el.textContent='VERSION 7.4 · MEAL & RECIPE PLANNER';
  }
 });
}
function boot(){
 style();
 attach();
 updateVersion();
 if(document.body){
  new MutationObserver(()=>attach()).observe(document.body,{
   childList:true,
   subtree:true
  });
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
