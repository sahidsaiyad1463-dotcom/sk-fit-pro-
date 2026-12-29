/* SK FIT PRO V7.3 - PROFILE, PASSWORD & SESSION CONTROLS
   Loaded after V7.2. V7.2 and fitness-data storage are left unchanged.
*/
(() => {
'use strict';
const PROJECT_URL='https://mzsyzkdljbyoxscluezn.supabase.co';
const API_KEY='sb_publishable_RC8mDeOCY89huO_TPyafnQ_U23eE2Bd';
const AUTH_KEY='sb-mzsyzkdljbyoxscluezn-auth-token';
const SITE_URL='https://sahidsaiyad1463-dotcom.github.io/sk-fit-pro-/';
const IDLE_LIMIT=5*60*1000;
const LAST_ACTIVE_KEY='skfitpro_v73_last_active';
let idleTimer=null, toolbarReady=false, listenersInstalled=false, recoveryStarted=false, lastUid=null;

const css=`
#v73bar{position:fixed;right:10px;top:calc(env(safe-area-inset-top,0px) + 10px);z-index:1000001;display:flex;gap:7px}
#v73bar button,#v73modal button,#v73forgot button{border:0;border-radius:9px;padding:10px 12px;background:#ef4444;color:#fff;font-weight:800;font-size:12px}
#v73bar button.secondary,#v73modal button.secondary{background:#343740}
#v73modal{position:fixed;inset:0;z-index:1000002;background:#000c;display:grid;place-items:center;padding:16px;font-family:system-ui;color:#fff}
#v73card{width:100%;max-width:440px;max-height:88vh;overflow:auto;background:#1b1d22;border:1px solid #444;border-radius:16px;padding:18px;box-sizing:border-box}
#v73card h2{margin:0 0 12px}
#v73card label{display:block;font-size:13px;color:#ccc;margin:10px 0 4px}
#v73card input{width:100%;box-sizing:border-box;padding:12px;border-radius:9px;border:1px solid #555;background:#111216;color:#fff;font-size:15px}
#v73card .v73row{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
#v73card .v73row button{flex:1}
#v73msg{font-size:13px;line-height:1.5;color:#ffb4b4;min-height:20px;margin-top:10px}
#v73forgot{margin-top:6px}
#v73forgot button{width:100%;background:#343740}
`;
function addStyle(){if(document.getElementById('v73style'))return;const s=document.createElement('style');s.id='v73style';s.textContent=css;document.head.appendChild(s);}
function readSession(){try{const x=JSON.parse(localStorage.getItem(AUTH_KEY)||'null');return x&&x.access_token?x:null;}catch(e){return null;}}
function api(path,method='GET',body=null,token=null){
 const session=readSession(),access=token||session?.access_token;
 const headers={apikey:API_KEY,'Content-Type':'application/json'};
 if(access)headers.Authorization='Bearer '+access;
 return fetch(PROJECT_URL+path,{method,headers,body:body?JSON.stringify(body):undefined}).then(async r=>{
  const data=await r.json().catch(()=>({}));
  if(!r.ok)throw new Error(data.msg||data.message||data.error_description||data.error||'Request failed ('+r.status+')');
  return data;
 });
}
function msg(t){const n=document.getElementById('v73msg');if(n)n.textContent=t;}
function escapeHtml(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function closeModal(){document.getElementById('v73modal')?.remove();}
function showModal(title,body){
 addStyle();document.getElementById('v73modal')?.remove();
 const w=document.createElement('div');w.id='v73modal';
 w.innerHTML='<div id="v73card"><h2>'+title+'</h2>'+body+'<div id="v73msg"></div><div class="v73row"><button class="secondary" id="v73close">CLOSE</button></div></div>';
 document.body.appendChild(w);document.getElementById('v73close').onclick=closeModal;
 w.addEventListener('click',e=>{if(e.target===w)closeModal();});
}
async function getProfile(){
 const s=readSession();if(!s?.user?.id)throw new Error('Login session not found. Please sign in again.');
 const rows=await api('/rest/v1/profiles?id=eq.'+encodeURIComponent(s.user.id)+'&select=id,full_name,role,status,created_at');
 if(!Array.isArray(rows)||!rows[0])throw new Error('Profile details could not be loaded.');
 return {profile:rows[0],user:s.user};
}
function showChangePassword(){
 showModal('Change Password',`
  <label>New Password (minimum 8 characters)</label><input id="v73newpass" type="password" autocomplete="new-password">
  <label>Confirm New Password</label><input id="v73confirm" type="password" autocomplete="new-password">
  <div class="v73row"><button id="v73savepass">SAVE PASSWORD</button></div>`);
 document.getElementById('v73savepass').onclick=savePassword;
}
async function savePassword(){
 const p=document.getElementById('v73newpass')?.value||'',c=document.getElementById('v73confirm')?.value||'';
 if(p.length<8){msg('Password कम से कम 8 characters का होना चाहिए।');return;}
 if(p!==c){msg('दोनों Password एक जैसे नहीं हैं।');return;}
 const b=document.getElementById('v73savepass');if(b){b.disabled=true;b.textContent='SAVING...';}
 try{await api('/auth/v1/user','PUT',{password:p});msg('Password successfully changed.');}
 catch(e){msg(e.message);}
 finally{if(b){b.disabled=false;b.textContent='SAVE PASSWORD';}}
}
async function logout(){
 const s=readSession();
 try{if(s?.access_token)await api('/auth/v1/logout','POST',null,s.access_token).catch(()=>{});}
 finally{localStorage.removeItem(AUTH_KEY);localStorage.removeItem(LAST_ACTIVE_KEY);location.reload();}
}
async function showProfile(){
 try{
  const d=await getProfile(),p=d.profile,u=d.user;
  showModal('My Profile',`
   <p style="color:#aaa;font-size:13px">Your SK FIT PRO account details</p>
   <div style="background:#111216;border-radius:10px;padding:12px;line-height:1.9">
    <b>Name:</b> ${escapeHtml(p.full_name||u.email||'User')}<br>
    <b>Email:</b> ${escapeHtml(u.email||'')}<br>
    <b>Role:</b> ${escapeHtml(p.role||'user')}<br>
    <b>Status:</b> ${escapeHtml(p.status||'')}
   </div>
   <div class="v73row"><button id="v73change">CHANGE PASSWORD</button><button class="secondary" id="v73logout2">LOGOUT</button></div>`);
  document.getElementById('v73change').onclick=showChangePassword;
  document.getElementById('v73logout2').onclick=logout;
 }catch(e){alert(e.message);}
}
function addToolbar(){
 if(toolbarReady||!readSession()||document.getElementById('v72gate'))return;
 toolbarReady=true;addStyle();
 const bar=document.createElement('div');bar.id='v73bar';
 bar.innerHTML='<button class="secondary" id="v73profile">PROFILE</button><button id="v73logout">LOGOUT</button>';
 document.body.appendChild(bar);
 document.getElementById('v73profile').onclick=showProfile;
 document.getElementById('v73logout').onclick=logout;
}
function addForgotPassword(){
 const box=document.getElementById('v72box');
 if(!box||document.getElementById('v73forgot'))return;
 const w=document.createElement('div');w.id='v73forgot';w.innerHTML='<button type="button" id="v73forgotbtn">FORGOT PASSWORD?</button>';
 const b=document.getElementById('v72login');if(b)b.insertAdjacentElement('afterend',w);else box.appendChild(w);
 document.getElementById('v73forgotbtn').onclick=forgotPassword;
}
async function forgotPassword(){
 const email=document.getElementById('v72email')?.value.trim();
 if(!email){const m=document.getElementById('v72msg');if(m)m.textContent='पहले अपना registered email भरें।';return;}
 const b=document.getElementById('v73forgotbtn');b.disabled=true;b.textContent='SENDING...';
 try{
  await api('/auth/v1/recover?redirect_to='+encodeURIComponent(SITE_URL),'POST',{email});
  const m=document.getElementById('v72msg');if(m)m.textContent='अगर यह registered email है, तो password reset link भेज दिया गया है। Inbox और spam folder देखें।';
 }catch(e){const m=document.getElementById('v72msg');if(m)m.textContent=e.message;}
 finally{b.disabled=false;b.textContent='FORGOT PASSWORD?';}
}
function showRecoveryForm(){
 if(recoveryStarted||!/type=recovery/i.test(location.hash))return;
 recoveryStarted=true;
 let tries=0;const timer=setInterval(()=>{
  tries++;if(!readSession()){if(tries>20)clearInterval(timer);return;}
  clearInterval(timer);
  showModal('Reset Password',`
   <p style="color:#aaa;font-size:13px">Enter your new password below.</p>
   <label>New Password (minimum 8 characters)</label><input id="v73newpass" type="password" autocomplete="new-password">
   <label>Confirm New Password</label><input id="v73confirm" type="password" autocomplete="new-password">
   <div class="v73row"><button id="v73savepass">RESET PASSWORD</button></div>`);
  document.getElementById('v73savepass').onclick=async()=>{
   await savePassword();
   if(!document.getElementById('v73msg')?.textContent.includes('successfully'))return;
   history.replaceState(null,'',location.pathname+location.search);
   setTimeout(closeModal,1200);
  };
 },500);
}
function checkIdle(){
 if(!readSession())return;
 const last=Number(localStorage.getItem(LAST_ACTIVE_KEY)||0);
 if(last&&Date.now()-last>=IDLE_LIMIT){logout();return;}
 if(!last)localStorage.setItem(LAST_ACTIVE_KEY,String(Date.now()));
}
function touchActivity(){
 if(!readSession())return;
 localStorage.setItem(LAST_ACTIVE_KEY,String(Date.now()));
 clearTimeout(idleTimer);
 idleTimer=setTimeout(()=>{if(Date.now()-Number(localStorage.getItem(LAST_ACTIVE_KEY)||0)>=IDLE_LIMIT)logout();},IDLE_LIMIT+300);
}
function boot(){
 addStyle();
 const observer=new MutationObserver(()=>{addForgotPassword();if(readSession())addToolbar();});
 observer.observe(document.documentElement,{childList:true,subtree:true});
 if(!listenersInstalled){
  listenersInstalled=true;
  ['pointerdown','keydown','touchstart','click','scroll'].forEach(ev=>window.addEventListener(ev,touchActivity,{passive:true}));
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkIdle();});
 }
 const sync=()=>{
  const s=readSession();
  if(!s){document.getElementById('v73bar')?.remove();toolbarReady=false;lastUid=null;return;}
  if(s.user?.id!==lastUid){lastUid=s.user?.id;toolbarReady=false;}
  checkIdle();addToolbar();addForgotPassword();showRecoveryForm();
 };
 sync();setInterval(sync,1800);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();