/* SK FIT PRO V7.2 - SECURE AUTH FOUNDATION */
(() => {
'use strict';

const SUPABASE_URL = 'https://mzsyzkdljbyoxscluezn.supabase.co';
const SUPABASE_KEY = 'sb_publishable_RC8mDeOCY89huO_TPyafnQ_U23eE2Bd';

const STYLE = `
#v72gate{position:fixed;inset:0;z-index:999999;background:#101114;color:#fff;display:grid;place-items:center;padding:18px;overflow:auto;font-family:system-ui}
#v72box{width:100%;max-width:430px;background:#1b1d22;border:1px solid #343740;border-radius:18px;padding:20px}
#v72box h2{margin:0 0 7px;font-size:23px}
#v72box p{color:#aaa;font-size:13px;line-height:1.5}
#v72box input{width:100%;box-sizing:border-box;background:#111216;color:white;border:1px solid #444;padding:13px;border-radius:10px;margin:6px 0 12px;font-size:15px}
#v72box button{width:100%;padding:13px;border:0;border-radius:10px;background:#ef4444;color:white;font-weight:800;margin:5px 0}
#v72box button:disabled{opacity:.6}
#v72msg{font-size:13px;color:#ffaaaa;min-height:22px;margin:8px 0}
#v72admin{position:fixed;inset:0;z-index:999998;background:#101114;color:white;overflow:auto;padding:18px;font-family:system-ui}
#v72admin .vcard{background:#1b1d22;border:1px solid #343740;padding:13px;border-radius:12px;margin:10px 0}
#v72admin input{width:100%;box-sizing:border-box;background:#111216;color:white;border:1px solid #444;padding:11px;border-radius:9px;margin:5px 0 10px}
#v72admin button{padding:10px;border:0;border-radius:9px;background:#ef4444;color:white;font-weight:700;margin:4px}
#v72admin button.secondary{background:#30333a}
`;

let sb = null;
let currentUser = null;
let currentProfile = null;
let originalGet = Storage.prototype.getItem;
let originalSet = Storage.prototype.setItem;
let originalRemove = Storage.prototype.removeItem;
let storagePatched = false;

const scopedKey = uid => 'skfitpro_v72_user_' + uid;

function getScopedStorageKey(key) {
 if(!currentUser || typeof key !== 'string') return key;

 if(key === 'skfitpro_v1') {
  return scopedKey(currentUser.id);
 }

 if(key.startsWith('skfitpro_') &&
    !key.startsWith('skfitpro_v72_user_')) {
  return scopedKey(currentUser.id) + '__' + key;
 }

 return key;
}

function el(tag, attrs={}, html='') {
 const node = document.createElement(tag);
 Object.entries(attrs).forEach(([k,v]) => node.setAttribute(k,v));
 node.innerHTML = html;
 return node;
}

function message(t) {
 const m = document.getElementById('v72msg');
 if(m) m.textContent = t;
}

function installAppBridge() {
 const script = document.createElement('script');

 script.textContent = `
  window.__SKFIT72_RELOAD_DB = function() {
   try {
    db = load();
    if(typeof renderAll === 'function') renderAll();
    return true;
   } catch(error) {
    console.error('V7.2 database reload failed:', error);
    return false;
   }
  };
 `;

 document.head.appendChild(script);

 if(typeof window.__SKFIT72_RELOAD_DB !== 'function') {
  throw new Error('App database connection could not be initialized.');
 }
}

function installStorageScope() {
 if(storagePatched) return;
 storagePatched = true;

 Storage.prototype.getItem = function(key) {
  return originalGet.call(this, getScopedStorageKey(key));
 };

 Storage.prototype.setItem = function(key,value) {
  return originalSet.call(this, getScopedStorageKey(key),value);
 };

 Storage.prototype.removeItem = function(key) {
  return originalRemove.call(this, getScopedStorageKey(key));
 };
}

function restoreLegacyData() {
 const uid = currentUser.id;
 const mainKey = scopedKey(uid);
 const migrationFlag = 'skfitpro_v72_legacy_migrated_' + uid;

 let saved = originalGet.call(localStorage, mainKey);

 if(currentProfile.role === 'admin') {
  const migrated = originalGet.call(localStorage, migrationFlag);

  if(!migrated) {
   const keys = [];

   for(let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);

    if(
     key &&
     key.startsWith('skfitpro_') &&
     !key.startsWith('skfitpro_v72_user_') &&
     !key.startsWith('skfitpro_v72_legacy_migrated_')
    ) {
     keys.push(key);
    }
   }

   keys.forEach(key => {
    const oldValue = originalGet.call(localStorage, key);

    if(oldValue === null) return;

    const destination = key === 'skfitpro_v1'
     ? mainKey
     : mainKey + '__' + key;

    if(originalGet.call(localStorage, destination) === null) {
     originalSet.call(localStorage, destination, oldValue);
    }
   });

   saved = originalGet.call(localStorage, mainKey);

   originalSet.call(localStorage, migrationFlag, 'yes');
  }
 }

 return saved;
}

async function logActivity(type,details={}) {
 try {
  await sb.from('activity_events').insert({
   user_id:currentUser.id,
   event_type:type,
   details
  });
 } catch(error) {
  console.warn('Activity log failed:',error);
 }
}

function showLogin() {
 document.getElementById('v72gate')?.remove();

 const gate = el('div',{id:'v72gate'},`
  <div id="v72box">
   <div style="text-align:center;font-size:38px;font-weight:900;color:#ef4444">SK</div>
   <h2 style="text-align:center">SK FIT PRO</h2>
   <p style="text-align:center">Your Personal Fitness Account</p>
   <label>Email Address</label>
   <input id="v72email" type="email" autocomplete="username" placeholder="Enter your email">
   <label>Password</label>
   <input id="v72password" type="password" autocomplete="current-password" placeholder="Enter your password">
   <button id="v72login">LOGIN</button>
   <div id="v72msg"></div>
   <p style="text-align:center">Secure Email + Password Authentication</p>
  </div>
 `);

 document.body.appendChild(gate);
 document.getElementById('v72login').onclick = login;
}

async function login() {
 const email = document.getElementById('v72email').value.trim();
 const password = document.getElementById('v72password').value;

 if(!email || !password) {
  message('Email और Password दोनों भरें।');
  return;
 }

 const btn = document.getElementById('v72login');
 btn.disabled = true;
 btn.textContent = 'PLEASE WAIT...';
 message('');

 try {
  const {data,error} = await sb.auth.signInWithPassword({
   email,
   password
  });

  if(error) throw error;

  await loadProfile(data.user);
 } catch(error) {
  message(error.message || 'Login failed');
  btn.disabled = false;
  btn.textContent = 'LOGIN';
 }
}

async function loadProfile(user) {
 const {data,error} = await sb.from('profiles')
  .select('id,email,full_name,role,status')
  .eq('id',user.id)
  .single();

if(error || !data) {
  console.error('Profile Load Error:', error);
  await sb.auth.signOut();
  throw new Error(
    'Profile Load Error: ' + (error?.message || 'Profile record missing')
  );
}

 if(data.status !== 'active') {
  await sb.auth.signOut();
  throw new Error('Your account is inactive. Contact Admin.');
 }

 currentUser = user;
 currentProfile = data;

 restoreLegacyData();
 installStorageScope();

 if(!window.__SKFIT72_RELOAD_DB ||
    !window.__SKFIT72_RELOAD_DB()) {
  throw new Error('App data could not be loaded.');
 }

 document.getElementById('v72gate')?.remove();

 await logActivity('login',{source:'SK FIT PRO'});

 if(data.role === 'admin') {
  showAdminDashboard();
 }
}

function safe(value) {
 return String(value || '').replace(/[&<>"']/g,c => ({
  '&':'&amp;',
  '<':'&lt;',
  '>':'&gt;',
  '"':'&quot;',
  "'":'&#39;'
 }[c]));
}

function showAdminDashboard() {
 document.getElementById('v72admin')?.remove();

 const panel = el('div',{id:'v72admin'},`
  <div style="max-width:650px;margin:auto">
   <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
    <h2>SK FIT PRO · ADMIN</h2>
    <button id="v72logout">LOGOUT</button>
   </div>

   <p style="color:#aaa">
    Welcome, ${safe(currentProfile.full_name || currentProfile.email)}
   </p>

   <div class="vcard">
    <h3>Create New User</h3>
    <label>Full Name</label>
    <input id="v72newname" placeholder="User full name">
    <label>Email</label>
    <input id="v72newemail" type="email" placeholder="User email">
    <label>Password (minimum 8 characters)</label>
    <input id="v72newpass" type="password" placeholder="Create password">
    <button id="v72create">CREATE USER</button>
    <div id="v72adminmsg"></div>
   </div>

   <div class="vcard">
    <h3>User Analytics</h3>
    <div id="v72stats">Loading analytics...</div>
    <button class="secondary" id="v72refresh">REFRESH</button>
   </div>

   <div class="vcard">
    <h3>Manage Users</h3>
    <div id="v72users">Loading users...</div>
   </div>
  </div>
 `);

 document.body.appendChild(panel);

 document.getElementById('v72logout').onclick = logout;
 document.getElementById('v72create').onclick = createUser;
 document.getElementById('v72refresh').onclick = refreshAdmin;

 refreshAdmin();
}

async function adminCall(body) {
 const {data,error} = await sb.functions.invoke('admin-users',{body});

 if(error) throw error;
 if(data?.error) throw new Error(data.error);

 return data;
}

async function createUser() {
 const name = document.getElementById('v72newname').value.trim();
 const email = document.getElementById('v72newemail').value.trim();
 const password = document.getElementById('v72newpass').value;
 const out = document.getElementById('v72adminmsg');

 try {
  if(!name || !email || password.length < 8) {
   throw new Error('Name, valid email and 8-character password required.');
  }

  out.textContent = 'Creating user...';

  await adminCall({
   action:'create',
   full_name:name,
   email,
   password
  });

  out.textContent = 'User created successfully.';

  document.getElementById('v72newname').value = '';
  document.getElementById('v72newemail').value = '';
  document.getElementById('v72newpass').value = '';

  await refreshAdmin();
 } catch(error) {
  out.textContent = error.message || 'Could not create user.';
 }
}

async function changeStatus(id,status) {
 try {
  await adminCall({
   action:'status',
   user_id:id,
   status
  });

  await refreshAdmin();
 } catch(error) {
  alert(error.message || 'Status update failed');
 }
}

async function refreshAdmin() {
 const stats = document.getElementById('v72stats');
 const users = document.getElementById('v72users');

 if(!stats || !users) return;

 stats.textContent = 'Loading...';
 users.textContent = 'Loading...';

 try {
  const {data:profiles,error:pError} = await sb.from('profiles')
   .select('id,email,full_name,role,status,created_at')
   .order('created_at',{ascending:false});

  if(pError) throw pError;

  const {data:events,error:eError} = await sb.from('activity_events')
   .select('user_id,event_type,created_at')
   .order('created_at',{ascending:false})
   .limit(500);

  if(eError) throw eError;

  const active = profiles.filter(x => x.status === 'active').length;
  const today = new Date().toISOString().slice(0,10);
  const newToday = profiles.filter(x =>
   (x.created_at || '').slice(0,10) === today
  ).length;

  stats.innerHTML = `
   <p>Total Users: <b>${profiles.length}</b></p>
   <p>Active Users: <b>${active}</b></p>
   <p>New Today: <b>${newToday}</b></p>
   <p>Activity Records: <b>${events.length}</b></p>
  `;

  users.innerHTML = profiles.map(u => {
   const last = events.find(e => e.user_id === u.id);

   return `<div style="border-top:1px solid #444;padding:10px 0">
    <b>${safe(u.full_name || u.email)}</b><br>
    <small>${safe(u.email)} · ${safe(u.role)} · ${safe(u.status)}</small><br>
    <small>Last activity: ${
     last ? safe(new Date(last.created_at).toLocaleString()) : 'No activity'
    }</small><br>
    ${
     u.role !== 'admin'
     ? `<button onclick="window.SKFIT72status('${safe(u.id)}','${u.status === 'active' ? 'inactive' : 'active'}')">${u.status === 'active' ? 'DEACTIVATE' : 'ACTIVATE'}</button>`
     : '<small>Admin account</small>'
    }
   </div>`;
  }).join('');
 } catch(error) {
  stats.textContent = 'Analytics error: ' + (error.message || 'Unknown error');
  users.textContent = 'Could not load users.';
 }
}

window.SKFIT72status = changeStatus;

async function logout() {
 await logActivity('logout');
 await sb.auth.signOut();
 location.reload();
}

async function start() {
 if(!SUPABASE_KEY || SUPABASE_KEY.includes('PASTE_YOUR')) {
  alert('GitHub file में अपनी Supabase Publishable Key डालना बाकी है।');
  return;
 }

 installAppBridge();

 const script = document.createElement('script');
 script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';

 script.onload = async () => {
  try {
   sb = window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);

   document.head.appendChild(el('style',{},STYLE));

   const {data,error} = await sb.auth.getSession();
   if(error) throw error;

   if(data.session) {
    await loadProfile(data.session.user);
   } else {
    showLogin();
   }
  } catch(error) {
   console.error('V7.2 startup error:',error);
   showLogin();
   message(error.message || 'Please try again.');
  }
 };

 script.onerror = () => {
  alert('Supabase library load failed. Internet connection check करें.');
 };

 document.head.appendChild(script);
}

if(document.readyState === 'loading') {
 document.addEventListener('DOMContentLoaded',start);
} else {
 start();
}

})();
