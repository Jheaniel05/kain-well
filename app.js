const foods=[
 {id:'adobo',name:'Chicken adobo',tag:'protein',emoji:'🍗',desc:'Philippines · soy-vinegar braised chicken',cal:280,protein:25,carbs:8,fat:16},
 {id:'sinigang',name:'Sinigang na hipon',tag:'protein',emoji:'🍲',desc:'Philippines · tamarind shrimp soup',cal:180,protein:21,carbs:12,fat:5},
 {id:'chicken-tikka',name:'Chicken tikka',tag:'protein',emoji:'🍢',desc:'India · grilled spiced chicken',cal:265,protein:31,carbs:7,fat:12},
 {id:'salmon',name:'Baked salmon',tag:'protein',emoji:'🐟',desc:'North America · salmon with herbs',cal:310,protein:34,carbs:2,fat:18},
 {id:'tofu',name:'Mapo tofu',tag:'protein',emoji:'🥢',desc:'China · tofu in savory chili sauce',cal:230,protein:15,carbs:12,fat:14},
 {id:'falafel',name:'Falafel',tag:'protein',emoji:'🧆',desc:'Middle East · seasoned chickpea fritters',cal:330,protein:13,carbs:35,fat:16},
 {id:'kangkong',name:'Garlic greens',tag:'vegetables',emoji:'🥬',desc:'Southeast Asia · leafy greens with garlic',cal:110,protein:4,carbs:9,fat:6},
 {id:'ratatouille',name:'Ratatouille',tag:'vegetables',emoji:'🍆',desc:'France · stewed seasonal vegetables',cal:145,protein:4,carbs:17,fat:7},
 {id:'greeksalad',name:'Greek salad',tag:'vegetables',emoji:'🥗',desc:'Greece · tomato, cucumber, feta',cal:190,protein:6,carbs:12,fat:13},
 {id:'rice',name:'Steamed white rice',tag:'carbs',emoji:'🍚',desc:'Global · 1 cup cooked',cal:205,protein:4,carbs:45,fat:0},
 {id:'brownrice',name:'Brown rice',tag:'carbs',emoji:'🌾',desc:'Global · 1 cup cooked',cal:215,protein:5,carbs:45,fat:2},
 {id:'ramen',name:'Miso ramen',tag:'carbs',emoji:'🍜',desc:'Japan · noodles in miso broth',cal:430,protein:18,carbs:58,fat:14},
 {id:'tacos',name:'Bean tacos',tag:'carbs',emoji:'🌮',desc:'Mexico · beans, corn tortilla, salsa',cal:290,protein:12,carbs:43,fat:8},
 {id:'camote',name:'Baked sweet potato',tag:'carbs',emoji:'🍠',desc:'Global · 1 medium',cal:135,protein:2,carbs:32,fat:0},
 {id:'mango',name:'Fresh mango',tag:'fruit',emoji:'🥭',desc:'Tropical · 1 cup sliced',cal:100,protein:1,carbs:25,fat:1},
 {id:'banana',name:'Banana',tag:'fruit',emoji:'🍌',desc:'Global · 1 medium piece',cal:105,protein:1,carbs:27,fat:0},
 {id:'berries',name:'Mixed berries',tag:'fruit',emoji:'🫐',desc:'Global · 1 cup',cal:85,protein:1,carbs:21,fat:1},
 {id:'papaya',name:'Papaya',tag:'fruit',emoji:'🍊',desc:'Tropical · 1 cup sliced',cal:55,protein:1,carbs:14,fat:0}
];
const state=JSON.parse(localStorage.getItem('kainwell-state')||'null')||{logs:[],water:4,waterGoal:8,goal:1800,name:'Jen',theme:'light'};
if(!state.waterGoal)state.waterGoal=8;
const session=localStorage.getItem('kainwell-session');
let deferredInstallPrompt;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function save(){localStorage.setItem('kainwell-state',JSON.stringify(state))}
function applyTheme(){document.body.classList.toggle('dark',state.theme==='dark');$('#themeBtn').textContent=state.theme==='dark'?'☀':'☾';$('#themeBtn').title=state.theme==='dark'?'Switch to light mode':'Switch to dark mode';$('#themeBtn').setAttribute('aria-label',$('#themeBtn').title)}
function showApp(){
 $('#authScreen').classList.add('hidden');$('.app-shell').classList.remove('auth-hidden');
}
function showLogin(){
 $('#authScreen').classList.remove('hidden');$('.app-shell').classList.add('auth-hidden');
}
function today(){return new Date().toISOString().slice(0,10)}
function currentLogs(){return state.logs.filter(x=>x.date===today())}
function render(){const logs=currentLogs();const totals=logs.reduce((a,x)=>({cal:a.cal+x.cal,protein:a.protein+x.protein,carbs:a.carbs+x.carbs,fat:a.fat+x.fat}),{cal:0,protein:0,carbs:0,fat:0});
 $('#caloriesValue').textContent=totals.cal;$('#calorieGoalText').textContent=state.goal.toLocaleString();$('#proteinValue').textContent=totals.protein+'g';$('#carbsValue').textContent=totals.carbs+'g';$('#fatValue').textContent=totals.fat+'g';
 $('#calorieDonut').style.background=`conic-gradient(var(--green) ${Math.min(360,totals.cal/state.goal*360)}deg,#e7efe5 0deg)`;[['#proteinBar',totals.protein/100],['#carbsBar',totals.carbs/225],['#fatBar',totals.fat/60]].forEach(([s,v])=>$(s).style.width=Math.min(100,v*100)+'%');
 $('#waterValue').textContent=state.water;$('#waterGoalText').textContent=state.waterGoal;$('#waterAmount').value=state.water;$('#waterCups').innerHTML=Array.from({length:state.waterGoal},(_,i)=>`<span class="cup ${i<state.water?'filled':''}" data-cup="${i+1}" title="Set water to ${i+1} glasses"></span>`).join('');$('#mealSummary').textContent=logs.length?`${logs.length} item${logs.length>1?'s':''} logged · ${totals.cal} kcal`:'No meals logged yet';
 $('#mealList').innerHTML=logs.map((x,i)=>`<div class="meal-item"><div class="meal-icon">${x.emoji||'🍽️'}</div><div class="meal-info"><strong>${x.name}</strong><span>${x.tag||'custom'} · ${x.protein||0}g protein</span></div><span class="meal-kcal">${x.cal} kcal</span><button class="remove-btn" data-remove="${i}" aria-label="Remove">×</button></div>`).join('');$('#emptyState').style.display=logs.length?'none':'block';
 $$('#mealList [data-remove]').forEach(b=>b.onclick=()=>{const all=currentLogs();state.logs.splice(state.logs.indexOf(all[+b.dataset.remove]),1);save();render()});$('#nameInput').value=state.name;$('#goalInput').value=state.goal;document.querySelector('h1').innerHTML=`Good morning, ${state.name}<span class="accent">.</span>`;}
 function foodCard(f){return `<article class="food-card"><div class="food-top"><span class="food-emoji">${f.emoji}</span><span class="food-tag">${f.tag}</span></div><h3>${f.name}</h3><p>${f.desc}</p><div class="food-meta"><span><b>${f.cal}</b> kcal</span><span><b>${f.protein}g</b> protein</span></div></article>`}
function renderFoods(filter='all',query=''){const result=foods.filter(f=>(filter==='all'||f.tag===filter)&&f.name.toLowerCase().includes(query.toLowerCase()));$('#foodGrid').innerHTML=result.map(foodCard).join('')||'<p class="muted">No foods found. Try another search.</p>'}
function renderModal(query=''){const result=foods.filter(f=>f.name.toLowerCase().includes(query.toLowerCase()));$('#modalFoods').innerHTML=result.map(f=>`<button class="modal-food" data-food="${f.id}"><span class="food-emoji">${f.emoji}</span><strong>${f.name}</strong><span>${f.cal} kcal</span></button>`).join('');$$('[data-food]').forEach(b=>b.onclick=()=>{const f=foods.find(x=>x.id===b.dataset.food);state.logs.push({...f,date:today()});save();render();closeModal()})}
function openModal(){renderModal();$('#logModal').classList.add('open');$('#modalSearch').focus()}function closeModal(){$('#logModal').classList.remove('open')}
function showView(name){$$('.view').forEach(v=>v.classList.remove('active-view'));$('#'+name+'View').classList.add('active-view');$$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===name))}
document.addEventListener('click',e=>{const nav=e.target.closest('.nav-item');if(nav)showView(nav.dataset.view)});['openLogBtn','openLogBtn2','emptyLogBtn','openLogBtn3'].forEach(id=>$('#'+id)?.addEventListener('click',openModal));$('#closeModal').onclick=closeModal;$('#logModal').onclick=e=>{if(e.target.id==='logModal')closeModal()};$('#modalSearch').oninput=e=>renderModal(e.target.value);$('#addWaterBtn').onclick=()=>{if(state.water<8){state.water++;save();render()}};
 $$('.filter').forEach(b=>b.onclick=()=>{$$('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderFoods(b.dataset.filter,$('#foodSearch').value)});$('#foodSearch').oninput=e=>renderFoods($('.filter.active').dataset.filter,e.target.value);$('#addCustomBtn').onclick=()=>{const name=$('#customFood').value.trim(),cal=+$('#customCalories').value;if(name&&cal){state.logs.push({name,cal,protein:0,carbs:0,fat:0,date:today(),emoji:'🍽️',tag:'custom'});save();render();closeModal();$('#customFood').value='';$('#customCalories').value=''}};
 function setWater(amount){state.water=Math.max(0,Math.min(30,Math.round(+amount||0)));save();render()}$('#saveWaterBtn').onclick=()=>setWater($('#waterAmount').value);$('#waterCups').onclick=e=>{const cup=e.target.closest('[data-cup]');if(cup)setWater(cup.dataset.cup)};$('#addWaterBtn').onclick=()=>setWater(state.water+1);
$('#saveSettingsBtn').onclick=()=>{state.name=$('#nameInput').value.trim()||'Jen';state.goal=+$('#goalInput').value||1800;state.waterGoal=Math.max(1,Math.min(30,Math.round(+$('#waterGoalInput').value||8)));save();render();alert('Preferences saved.')};$('#clearDataBtn').onclick=()=>{if(confirm('Clear all of today’s logged food?')){state.logs=state.logs.filter(x=>x.date!==today());save();render()}};$('#themeBtn').onclick=()=>{state.theme=state.theme==='dark'?'light':'dark';save();applyTheme()};$('#logoutBtn').onclick=()=>{localStorage.removeItem('kainwell-session');showLogin()};
$('#quickLogoutBtn').onclick=()=>{localStorage.removeItem('kainwell-session');showLogin()};
$('#loginForm').onsubmit=e=>{e.preventDefault();const email=$('#loginEmail').value.trim();const password=$('#loginPassword').value;if(password.length<4)return;localStorage.setItem('kainwell-session',JSON.stringify({email}));state.name=email.split('@')[0]||'Jen';save();showApp();render()};$('#demoLoginBtn').onclick=()=>{localStorage.setItem('kainwell-session',JSON.stringify({email:'demo@kainwell.app'}));state.name='Jen';save();showApp();render()};
const now=new Date();$('#todayLabel').textContent=now.toLocaleDateString('en-PH',{month:'short',day:'numeric',year:'numeric'});applyTheme();$('#waterGoalInput').value=state.waterGoal;renderFoods();if(session)showApp();else showLogin();render();
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstallPrompt=e;$('#installBtn').hidden=false});
$('#installBtn').onclick=async()=>{if(!deferredInstallPrompt)return;deferredInstallPrompt.prompt();await deferredInstallPrompt.userChoice;deferredInstallPrompt=null;$('#installBtn').hidden=true};
window.addEventListener('appinstalled',()=>{$('#installBtn').hidden=true});
if('serviceWorker' in navigator && location.protocol!=='file:'){window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}
