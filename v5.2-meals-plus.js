/* SK FIT PRO 5.2 Meals Plus — recipe search + multi-day planner */
(function(){
'use strict';
const KEY='skfitpro_v1';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>new Date().toISOString().slice(0,10);
const recipes=[
{name:'Chicken Biryani',meal:'Lunch',cal:560,p:38,c:62,f:17,mins:55,ingredients:['Chicken 150 g','Basmati rice 75 g raw','Onion 60 g','Curd 40 g','Oil 2 tsp','Biryani masala, mint, coriander'],steps:['चावल धोकर 20 मिनट भिगोएँ।','प्याज को मापे हुए तेल में सुनहरा करें।','चिकन, दही और मसाले डालकर अच्छी तरह पकाएँ।','चावल और पानी डालकर ढकें; चावल और चिकन पूरी तरह पकने तक पकाएँ।']},
{name:'Hyderabadi Chicken Dum Biryani',meal:'Lunch',cal:590,p:40,c:66,f:18,mins:70,ingredients:['Chicken 160 g','Basmati rice 75 g raw','Onion 60 g','Curd 50 g','Oil 2 tsp','Mint, saffron, biryani masala'],steps:['चिकन को दही और मसालों में मेरिनेट करें।','चावल 70% पकाएँ।','चिकन और चावल की परत लगाकर ढकें।','धीमी आँच पर चिकन और चावल पूरी तरह पकाएँ।']},
{name:'Veg Biryani',meal:'Lunch',cal:470,p:13,c:76,f:12,mins:45,ingredients:['Basmati rice 75 g raw','Mixed vegetables 180 g','Curd 50 g','Oil 2 tsp','Biryani masala, mint'],steps:['चावल आधा पकाएँ।','सब्जियाँ मसालों के साथ पकाएँ।','चावल की परत लगाकर दम पर पकाएँ।']},
{name:'Egg Biryani',meal:'Lunch',cal:520,p:22,c:65,f:16,mins:40,ingredients:['2 boiled eggs','Basmati rice 75 g raw','Onion 50 g','Oil 2 tsp','Curd 30 g','Biryani masala'],steps:['अंडों पर हल्के कट लगाकर मसाले में लपेटें।','प्याज भूनकर चावल और मसाले मिलाएँ।','अंडे डालकर ढकें और पूरी तरह गर्म होने तक पकाएँ।']},
{name:'Chicken Fried Rice',meal:'Lunch',cal:490,p:34,c:58,f:12,mins:25,ingredients:['Cooked rice 180 g','Chicken 120 g','Mixed vegetables 80 g','Oil 1 tsp','Soy sauce, pepper'],steps:['चिकन पूरी तरह पकाएँ।','सब्जियाँ हल्की पकाएँ।','चावल और seasoning मिलाकर तेज आँच पर toss करें।']},
{name:'Classic Masala Omelette',meal:'Breakfast',cal:230,p:16,c:4,f:16,mins:10,ingredients:['2 whole eggs','Onion 20 g','Tomato 20 g','Green chilli','Oil 1 tsp','Salt, pepper'],steps:['अंडे फेंटें और कटी सब्जियाँ मिलाएँ।','नॉन-स्टिक पैन में तेल मापकर डालें।','मध्यम-धीमी आँच पर दोनों तरफ पूरी तरह पकाएँ।']},
{name:'Egg White Omelette',meal:'Breakfast',cal:125,p:20,c:3,f:4,mins:8,ingredients:['4 egg whites','Onion 20 g','Tomato 20 g','Spinach 20 g','Oil ½ tsp'],steps:['Egg whites फेंटें।','सब्जियाँ मिलाएँ।','नॉन-स्टिक पैन में पूरी तरह पकाएँ।']},
{name:'Chicken Omelette',meal:'Breakfast',cal:290,p:34,c:4,f:15,mins:12,ingredients:['2 eggs','Cooked chicken 70 g','Onion 15 g','Oil 1 tsp'],steps:['चिकन पहले पूरी तरह पकाएँ।','अंडे फेंटकर प्याज और चिकन मिलाएँ।','पैन में पूरी तरह सेट होने तक पकाएँ।']},
{name:'Grilled Chicken Breast',meal:'Lunch',cal:260,p:48,c:0,f:6,mins:20,ingredients:['Chicken breast 160 g','Oil 1 tsp','Lemon, pepper, salt'],steps:['चिकन पर seasoning लगाएँ।','मापे हुए तेल में पकाएँ।','अंदर तक पूरी तरह पकाएँ।']},
{name:'Chicken Curry',meal:'Dinner',cal:380,p:35,c:12,f:20,mins:35,ingredients:['Chicken 150 g','Onion 50 g','Tomato 70 g','Oil 2 tsp','Spices'],steps:['प्याज-टमाटर मसाला पकाएँ।','चिकन डालकर ढकें।','चिकन पूरी तरह पकने तक simmer करें।']},
{name:'Paneer Bhurji',meal:'Dinner',cal:320,p:22,c:12,f:21,mins:15,ingredients:['Paneer 120 g','Onion 40 g','Tomato 50 g','Oil 1 tsp','Spices'],steps:['प्याज और टमाटर पकाएँ।','मसाले और crumbled paneer डालें।','3–4 मिनट पकाएँ।']},
{name:'Dal Tadka',meal:'Lunch',cal:240,p:14,c:34,f:6,mins:25,ingredients:['Cooked dal 180 g','Oil 1 tsp','Cumin, garlic, turmeric'],steps:['दाल उबालें।','जीरा-लहसुन का तड़का लगाएँ।','मसाले मिलाकर पकाएँ।']},
{name:'Chicken Salad Bowl',meal:'Lunch',cal:330,p:38,c:18,f:11,mins:20,ingredients:['Chicken 120 g','Cucumber 60 g','Tomato 60 g','Curd 40 g','Lemon, pepper'],steps:['चिकन पूरी तरह पकाएँ।','सब्जियाँ काटें।','चिकन और दही dressing मिलाएँ।']},
{name:'Oats Banana Bowl',meal:'Breakfast',cal:310,p:13,c:52,f:7,mins:7,ingredients:['Oats 40 g','Banana 1 small','Milk 150 ml','Cinnamon'],steps:['ओट्स दूध में पकाएँ।','केला काटकर मिलाएँ।']},
{name:'Moong Dal Chilla',meal:'Breakfast',cal:310,p:19,c:44,f:6,mins:20,ingredients:['Soaked moong dal 100 g','Onion 30 g','Oil 1 tsp','Ginger, chilli'],steps:['भीगी दाल पीसें।','प्याज और मसाले मिलाएँ।','तवे पर दोनों तरफ पकाएँ।']},
{name:'Fish Tawa Fry',meal:'Dinner',cal:290,p:34,c:4,f:15,mins:18,ingredients:['Fish 150 g','Oil 1 tsp','Lemon, chilli, turmeric'],steps:['मछली पर मसाले लगाएँ।','तवे पर दोनों तरफ पूरी तरह पकाएँ।']}
];
const aliases={chicken:['Chicken Biryani','Hyderabadi Chicken Dum Biryani','Chicken Fried Rice','Grilled Chicken Breast','Chicken Curry','Chicken Salad Bowl','Chicken Omelette'],biryani:['Chicken Biryani','Hyderabadi Chicken Dum Biryani','Veg Biryani','Egg Biryani'],omelet:['Classic Masala Omelette','Egg White Omelette','Chicken Omelette'],omelette:['Classic Masala Omelette','Egg White Omelette','Chicken Omelette'],egg:['Classic Masala Omelette','Egg White Omelette','Chicken Omelette','Egg Biryani']};
function allResults(q){
 const norm=q.toLowerCase().trim(); if(!norm)return recipes;
 const names=aliases[norm]||aliases[Object.keys(aliases).find(k=>norm.includes(k))||'']||[];
 return recipes.filter(r=>(r.name+' '+r.ingredients.join(' ')).toLowerCase().includes(norm)||names.includes(r.name));
}
function recipeCard(r){const i=recipes.indexOf(r);return `<article class="recipe-card"><div class="recipe-body"><h4>${esc(r.name)}</h4><p>${r.meal} · ${r.mins} min</p><p>${r.cal} kcal · Protein ${r.p} g · Carbs ${r.c} g · Fat ${r.f} g</p><button type="button" data-v52-view="${i}">View recipe</button></div></article>`}
function renderSearch(){
 const input=$('recipeSearch'),grid=$('recipeGrid');if(!input||!grid)return;
 const q=input.value||'',meal=$('recipeMeal')?.value||'All';
 let found=allResults(q).filter(r=>meal==='All'||r.meal===meal);
 grid.innerHTML=found.map(recipeCard).join('')||'<div class="empty">No matching recipe yet. Try chicken, biryani, omelette, egg, paneer or dal.</div>';
 grid.querySelectorAll('[data-v52-view]').forEach(b=>b.onclick=()=>showRecipe(recipes[+b.dataset.v52View]));
}
function showRecipe(r){
 const d=$('recipeDetail');if(!d)return;
 d.innerHTML=`<div class="recipe-detail"><h3>${esc(r.name)}</h3><p class="note">${r.meal} · ${r.mins} min · 1 serving</p><p><b>Approx nutrition:</b> ${r.cal} kcal · Protein ${r.p} g · Carbs ${r.c} g · Fat ${r.f} g</p><h4>Ingredients</h4><ul>${r.ingredients.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h4>Cooking steps</h4><ol>${r.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><button type="button" id="v52AddRecipe">Add to today's food log</button></div>`;
 $('v52AddRecipe').onclick=()=>addFood(r);
 d.scrollIntoView({behavior:'smooth',block:'nearest'});
}
function addFood(r,date=today()){
 try{let db=JSON.parse(localStorage.getItem(KEY)||'{}');db.foods=Array.isArray(db.foods)?db.foods:[];db.foods.unshift({id:Date.now()+Math.random(),date,name:r.name,qty:'1 serving (recipe estimate)',meal:r.meal,cal:r.cal,protein:r.p,carbs:r.c,fat:r.f,fiber:0,source:'SK FIT PRO 5.2 meal plan'});localStorage.setItem(KEY,JSON.stringify(db));if(typeof window.renderDiet==='function')window.renderDiet();alert(r.name+' added to food log for '+date)}catch(e){alert('Food log में add नहीं हो पाया। ऐप reload करके फिर कोशिश करें।')}}
function mealSet(style,day){
 const home=[
 recipes[5],recipes[11],recipes[14],recipes[9]
 ], high=[
 recipes[6],recipes[8],recipes[12],recipes[10]
 ], mixed=[
 recipes[13],recipes[0],recipes[7],recipes[15]
 ];
 const sets=[home,high,mixed];return sets[(day+(style==='protein'?1:style==='supplement'?2:0))%sets.length];
}
function buildMultiDay(){
 const host=$('dietPlanOutput');if(!host)return;
 const days=Math.max(1,Math.min(30,Number($('v52Days')?.value)||7));
 const style=$('planStyle')?.value||'home';
 const target=Math.max(1000,Math.min(6000,Number($('planCalories')?.value)||2200));
 const factor=target/1400;
 let html=`<div class="diet-plan-detail"><b>${days}-day meal plan</b><p class="note">अलग-अलग दिनों में recipes बदलेंगी। कुछ meals दोहराए जा सकते हैं ताकि grocery और cooking आसान रहे। Nutrition estimates हैं।</p></div>`;
 for(let d=0;d<days;d++){
  const set=mealSet(style,d);
  html+=`<div class="diet-plan-detail"><h3>Day ${d+1}</h3><div class="diet-plan-grid">`+set.map((r,j)=>`<div class="diet-plan-meal"><h4>${['Breakfast','Lunch','Snacks','Dinner'][j]}</h4><b>${esc(r.name)}</b><p class="macro-line">${Math.round(r.cal*factor)} kcal · P ${Math.round(r.p*factor)} g</p><button type="button" data-v52-add="${d}:${j}">Add to food log</button></div>`).join('')+`</div></div>`;
 }
 host.innerHTML=html;
 host.querySelectorAll('[data-v52-add]').forEach(b=>b.onclick=()=>{const [d,j]=b.dataset.v52Add.split(':').map(Number);const r=mealSet(style,d)[j];addFood({...r,cal:Math.round(r.cal*factor),p:Math.round(r.p*factor),c:Math.round(r.c*factor),f:Math.round(r.f*factor)},new Date(Date.now()+d*86400000).toISOString().slice(0,10));});
}
function init(){
 const search=$('recipeSearch');if(search){search.removeAttribute('oninput');search.addEventListener('input',renderSearch)}
 const meal=$('recipeMeal');if(meal){meal.removeAttribute('onchange');meal.addEventListener('change',renderSearch)}
 const plan=$('dietPlanOutput');if(plan&&!$('v52DaysWrap')){
  const wrap=document.createElement('div');wrap.id='v52DaysWrap';wrap.className='formgrid';wrap.innerHTML=`<div><label>How many days?</label><select id="v52Days"><option value="7">7 days</option><option value="15">15 days</option><option value="30">30 days</option></select></div><div style="display:flex;align-items:end"><button type="button" id="v52Build" style="width:100%">Build multi-day meal plan</button></div>`;
  plan.parentElement.insertBefore(wrap,plan);$('v52Build').onclick=buildMultiDay;
 }
 renderSearch();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(init,100));else setTimeout(init,100);
})();
