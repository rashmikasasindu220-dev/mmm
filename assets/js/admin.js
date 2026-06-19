const ADMIN_EMAIL = 'admin@earncraft.lk';
const ADMIN_CODE = '1234';
const defaultCraftVideos = [
  { id:'cv-1', title:'Content Writing මූලික වීඩියෝව', desc:'සිංහල සහ English content ideas, article structure, safe AI usage ගැන මූලික පාඩමක්.', price:'LKR XXXX', url:'#', level:'ආරම්භක' },
  { id:'cv-2', title:'Data Entry ආරම්භක පාඩම', desc:'Typing, spreadsheet basics, accuracy checking සහ beginner-friendly work preparation.', price:'LKR XXXX', url:'#', level:'ආරම්භක' },
  { id:'cv-3', title:'Social Media Management Guide', desc:'Post planning, caption writing, page handling සහ small business social media work basics.', price:'LKR XXXX', url:'#', level:'මූලික' },
  { id:'cv-4', title:'Freelancing Starter Guide', desc:'Profile preparation, portfolio idea, proposal writing සහ scam-safe freelance guidance.', price:'LKR XXXX', url:'#', level:'මූලික' },
  { id:'cv-5', title:'Graphic Design Basics', desc:'Canva style design, simple poster layouts, color use සහ client-friendly design basics.', price:'LKR XXXX', url:'#', level:'මූලික' },
  { id:'cv-6', title:'Digital Marketing මූලික දැනුම', desc:'Online promotion, audience, simple ad ideas සහ ethical marketing basics.', price:'LKR XXXX', url:'#', level:'මූලික' }
];
const defaultHubVideos = [
  { id:'hv-1', title:'Earn Hub ආරම්භක උපදෙස්', desc:'Lifetime access approval පසු Earn Hub භාවිතා කරන ආකාරය.', url:'#' },
  { id:'hv-2', title:'Micro Jobs Safety Guide', desc:'කුඩා වැඩ තෝරාගැනීමේදී scam වලින් ආරක්ෂා වන ක්‍රම.', url:'#' },
  { id:'hv-3', title:'Beginner Work Routine', desc:'දිනපතා කාලය කළමනාකරණය කර කුසලතා වැඩිදියුණු කිරීම.', url:'#' }
];
const defaultMicroJobs = [
  { id:'mj-1', title:'සිංහල typing sample task', category:'Data Entry', pay:'LKR XXX', desc:'දී ඇති text sample එක නිවැරදිව type කර format කිරීමේ demo micro job එකක්.' },
  { id:'mj-2', title:'Facebook caption idea list', category:'Content', pay:'LKR XXX', desc:'කුඩා ව්‍යාපාරයක් සඳහා captions 10ක් සකස් කිරීමේ demo task එකක්.' },
  { id:'mj-3', title:'Product photo naming task', category:'Online Store', pay:'LKR XXX', desc:'Product photos සඳහා clear Sinhala/English names සහ categories සකස් කිරීම.' },
  { id:'mj-4', title:'Simple Canva poster concept', category:'Design', pay:'LKR XXX', desc:'Business post එකකට layout idea එකක් සහ text plan එකක් සකස් කිරීම.' }
];
const store = { get(k,f){try{return JSON.parse(localStorage.getItem(k)) ?? f}catch{return f}}, set(k,v){localStorage.setItem(k,JSON.stringify(v))} };
const id = () => Date.now().toString(36) + Math.random().toString(36).slice(2,7);
function seedData(){
  if(!localStorage.getItem('ec_craftVideos')) store.set('ec_craftVideos', defaultCraftVideos);
  if(!localStorage.getItem('ec_hubVideos')) store.set('ec_hubVideos', defaultHubVideos);
  if(!localStorage.getItem('ec_microJobs')) store.set('ec_microJobs', defaultMicroJobs);
  if(!localStorage.getItem('ec_craftUsers')) store.set('ec_craftUsers', []);
  if(!localStorage.getItem('ec_hubUsers')) store.set('ec_hubUsers', []);
  if(!localStorage.getItem('ec_craftRequests')) store.set('ec_craftRequests', []);
  if(!localStorage.getItem('ec_hubRequests')) store.set('ec_hubRequests', []);
}
function statusText(status){ return status==='approved'?'අනුමතයි':status==='rejected'?'ප්‍රතික්ෂේපයි':'බලාපොරොත්තුවෙන්'; }
function statusClass(status){ return status==='approved'?'status-approved':status==='rejected'?'status-rejected':'status-pending'; }
function isLogged(){ return localStorage.getItem('ec_adminLogged') === 'yes'; }
function showPanel(){
  document.getElementById('adminLoginShell').hidden = true;
  document.getElementById('adminPanel').hidden = false;
  document.getElementById('adminLogoutBtn').hidden = false;
  renderAdmin();
}
function hidePanel(){
  document.getElementById('adminLoginShell').hidden = false;
  document.getElementById('adminPanel').hidden = true;
  document.getElementById('adminLogoutBtn').hidden = true;
}
function setupLogin(){
  const form = document.getElementById('adminLoginForm');
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const email = document.getElementById('adminEmail').value.trim().toLowerCase();
    const code = document.getElementById('adminCode').value.trim();
    if(email !== ADMIN_EMAIL || code !== ADMIN_CODE) return alert('පාලක login තොරතුරු නිවැරදි නොවේ.');
    localStorage.setItem('ec_adminLogged','yes'); showPanel();
  });
  document.getElementById('adminLogoutBtn').addEventListener('click',()=>{localStorage.removeItem('ec_adminLogged'); hidePanel();});
}
function setupTabs(){
  document.querySelectorAll('.side-tab').forEach(btn=>btn.addEventListener('click',()=>{
    document.querySelectorAll('.side-tab').forEach(b=>b.classList.remove('active'));
    document.querySelectorAll('.admin-page').forEach(p=>p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.panel).classList.add('active');
  }));
}
function setupForms(){
  document.getElementById('craftVideoForm').addEventListener('submit', e=>{
    e.preventDefault();
    const videos = store.get('ec_craftVideos', []);
    videos.unshift({id:id(),title:craftVideoTitle.value.trim(),desc:craftVideoDesc.value.trim(),price:craftVideoPrice.value.trim(),url:craftVideoUrl.value.trim(),level:'Admin upload'});
    store.set('ec_craftVideos', videos); e.target.reset(); renderAdmin();
  });
  document.getElementById('hubVideoForm').addEventListener('submit', e=>{
    e.preventDefault();
    const videos = store.get('ec_hubVideos', []);
    videos.unshift({id:id(),title:hubVideoTitle.value.trim(),desc:hubVideoDesc.value.trim(),url:hubVideoUrl.value.trim()});
    store.set('ec_hubVideos', videos); e.target.reset(); renderAdmin();
  });
  document.getElementById('microJobForm').addEventListener('submit', e=>{
    e.preventDefault();
    const jobs = store.get('ec_microJobs', []);
    jobs.unshift({id:id(),title:jobTitle.value.trim(),category:jobCategory.value.trim(),pay:jobPay.value.trim(),desc:jobDesc.value.trim()});
    store.set('ec_microJobs', jobs); e.target.reset(); renderAdmin();
  });
  document.getElementById('resetDemoBtn').addEventListener('click',()=>{
    if(!confirm('Demo data නැවත සකසන්නද? Users සහ requests ඉවත් වේ.')) return;
    ['ec_craftVideos','ec_hubVideos','ec_microJobs','ec_craftUsers','ec_hubUsers','ec_craftRequests','ec_hubRequests','ec_currentCraftUser','ec_currentHubUser'].forEach(k=>localStorage.removeItem(k));
    seedData(); renderAdmin(); alert('Demo data නැවත සකසා ඇත.');
  });
}
function renderStats(){
  const craftUsers = store.get('ec_craftUsers', []);
  const hubUsers = store.get('ec_hubUsers', []);
  const craftRequests = store.get('ec_craftRequests', []);
  const hubRequests = store.get('ec_hubRequests', []);
  const stats = [
    ['Earn Craft users', craftUsers.length],
    ['Earn Hub users', hubUsers.length],
    ['Craft requests', craftRequests.length],
    ['Hub lifetime requests', hubRequests.length],
    ['Approved total', craftRequests.filter(r=>r.status==='approved').length + hubRequests.filter(r=>r.status==='approved').length]
  ];
  document.getElementById('adminStats').innerHTML = stats.map(s=>`<div class="stat-card"><strong>${s[1]}</strong><span>${s[0]}</span></div>`).join('');
}
function renderCraftAdmin(){
  const videos = store.get('ec_craftVideos', []);
  const list = document.getElementById('craftVideoAdminList');
  list.innerHTML = videos.length ? videos.map(v=>`<div class="admin-item"><div><strong>${v.title}</strong><p>${v.price} • ${v.desc}</p></div><button class="mini-btn delete" data-delete-craft-video="${v.id}">ඉවත් කරන්න</button></div>`).join('') : `<div class="empty-state">වීඩියෝ නොමැත.</div>`;
  const requests = store.get('ec_craftRequests', []);
  const table = document.getElementById('craftRequestsTable');
  table.innerHTML = requests.length ? `<table class="data-table"><thead><tr><th>පරිශීලකයා</th><th>වීඩියෝව</th><th>මිල</th><th>තත්ත්වය</th><th>ක්‍රියාමාර්ග</th></tr></thead><tbody>${requests.map(r=>`<tr><td><strong>${r.userName}</strong><br><small>${r.userEmail}</small></td><td>${r.videoTitle}</td><td>${r.price || 'LKR XXXX'}</td><td><span class="status-pill ${statusClass(r.status)}">${statusText(r.status)}</span></td><td><div class="mini-actions"><button class="mini-btn approve" data-craft-approve="${r.id}">Approve</button><button class="mini-btn reject" data-craft-reject="${r.id}">Reject</button><button class="mini-btn delete" data-craft-delete="${r.id}">Delete</button></div></td></tr>`).join('')}</tbody></table>` : `<div class="empty-state">Earn Craft video requests නොමැත.</div>`;
}
function renderHubAdmin(){
  const hubReqs = store.get('ec_hubRequests', []);
  document.getElementById('hubRequestsTable').innerHTML = hubReqs.length ? `<table class="data-table"><thead><tr><th>පරිශීලකයා</th><th>Plan</th><th>මිල</th><th>තත්ත්වය</th><th>ක්‍රියාමාර්ග</th></tr></thead><tbody>${hubReqs.map(r=>`<tr><td><strong>${r.userName}</strong><br><small>${r.userEmail}</small></td><td>${r.plan}</td><td>${r.price}</td><td><span class="status-pill ${statusClass(r.status)}">${statusText(r.status)}</span></td><td><div class="mini-actions"><button class="mini-btn approve" data-hub-approve="${r.id}">Approve</button><button class="mini-btn reject" data-hub-reject="${r.id}">Reject</button><button class="mini-btn delete" data-hub-delete="${r.id}">Delete</button></div></td></tr>`).join('')}</tbody></table>` : `<div class="empty-state">Earn Hub lifetime requests නොමැත.</div>`;
  const hubVideos = store.get('ec_hubVideos', []);
  document.getElementById('hubVideoAdminList').innerHTML = hubVideos.length ? hubVideos.map(v=>`<div class="admin-item"><div><strong>${v.title}</strong><p>${v.desc}</p></div><button class="mini-btn delete" data-delete-hub-video="${v.id}">ඉවත් කරන්න</button></div>`).join('') : `<div class="empty-state">Hub videos නොමැත.</div>`;
  const jobs = store.get('ec_microJobs', []);
  document.getElementById('microJobAdminList').innerHTML = jobs.length ? jobs.map(j=>`<div class="admin-item"><div><strong>${j.title}</strong><p>${j.category} • ${j.pay}<br>${j.desc}</p></div><button class="mini-btn delete" data-delete-job="${j.id}">ඉවත් කරන්න</button></div>`).join('') : `<div class="empty-state">Micro jobs නොමැත.</div>`;
}
function bindAdminButtons(){
  document.querySelectorAll('[data-craft-approve]').forEach(b=>b.onclick=()=>updateReq('ec_craftRequests',b.dataset.craftApprove,'approved'));
  document.querySelectorAll('[data-craft-reject]').forEach(b=>b.onclick=()=>updateReq('ec_craftRequests',b.dataset.craftReject,'rejected'));
  document.querySelectorAll('[data-craft-delete]').forEach(b=>b.onclick=()=>deleteItem('ec_craftRequests',b.dataset.craftDelete));
  document.querySelectorAll('[data-hub-approve]').forEach(b=>b.onclick=()=>updateReq('ec_hubRequests',b.dataset.hubApprove,'approved'));
  document.querySelectorAll('[data-hub-reject]').forEach(b=>b.onclick=()=>updateReq('ec_hubRequests',b.dataset.hubReject,'rejected'));
  document.querySelectorAll('[data-hub-delete]').forEach(b=>b.onclick=()=>deleteItem('ec_hubRequests',b.dataset.hubDelete));
  document.querySelectorAll('[data-delete-craft-video]').forEach(b=>b.onclick=()=>deleteItem('ec_craftVideos',b.dataset.deleteCraftVideo));
  document.querySelectorAll('[data-delete-hub-video]').forEach(b=>b.onclick=()=>deleteItem('ec_hubVideos',b.dataset.deleteHubVideo));
  document.querySelectorAll('[data-delete-job]').forEach(b=>b.onclick=()=>deleteItem('ec_microJobs',b.dataset.deleteJob));
}
function updateReq(key, reqId, status){
  const arr = store.get(key, []);
  const item = arr.find(x=>x.id===reqId); if(item) item.status = status;
  store.set(key, arr); renderAdmin();
}
function deleteItem(key, itemId){
  const arr = store.get(key, []).filter(x=>x.id!==itemId);
  store.set(key, arr); renderAdmin();
}
function renderAdmin(){ renderStats(); renderCraftAdmin(); renderHubAdmin(); bindAdminButtons(); }

seedData(); setupLogin(); setupTabs(); setupForms();
if(isLogged()) showPanel(); else hidePanel();
