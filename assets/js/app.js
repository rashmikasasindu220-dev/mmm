const WHATSAPP_NUMBER = '94762041031';
const DISPLAY_PHONE = '0762041031';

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

const store = {
  get(key, fallback){
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  },
  set(key, value){ localStorage.setItem(key, JSON.stringify(value)); }
};

function seedData(){
  if(!localStorage.getItem('ec_craftVideos')) store.set('ec_craftVideos', defaultCraftVideos);
  if(!localStorage.getItem('ec_hubVideos')) store.set('ec_hubVideos', defaultHubVideos);
  if(!localStorage.getItem('ec_microJobs')) store.set('ec_microJobs', defaultMicroJobs);
  if(!localStorage.getItem('ec_craftUsers')) store.set('ec_craftUsers', []);
  if(!localStorage.getItem('ec_hubUsers')) store.set('ec_hubUsers', []);
  if(!localStorage.getItem('ec_craftRequests')) store.set('ec_craftRequests', []);
  if(!localStorage.getItem('ec_hubRequests')) store.set('ec_hubRequests', []);
}

function moneySafe(text){ return (text || 'LKR XXXX').trim(); }
function id(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,7); }
function enc(txt){ return encodeURIComponent(txt); }
function whatsappUrl(message){ return `https://wa.me/${WHATSAPP_NUMBER}?text=${enc(message)}`; }
function currentCraftUser(){ return store.get('ec_currentCraftUser', null); }
function currentHubUser(){ return store.get('ec_currentHubUser', null); }
function setCurrentCraftUser(user){ store.set('ec_currentCraftUser', user); }
function setCurrentHubUser(user){ store.set('ec_currentHubUser', user); }
function requestStatusClass(status){
  if(status === 'approved') return 'status-approved';
  if(status === 'rejected') return 'status-rejected';
  return 'status-pending';
}
function statusText(status){
  if(status === 'approved') return 'අනුමතයි';
  if(status === 'rejected') return 'ප්‍රතික්ෂේපයි';
  return 'බලාපොරොත්තුවෙන්';
}

function renderCraftAuth(){
  const box = document.getElementById('craftAuthBox');
  if(!box) return;
  const user = currentCraftUser();
  if(user){
    box.innerHTML = `
      <div class="locked-box">
        <h3>${user.name}</h3>
        <p>ඔබ Earn Craft video buying ගිණුමෙන් login වී ඇත.</p>
        <button class="btn secondary full" id="craftLogout">පිටවන්න</button>
      </div>`;
    document.getElementById('craftLogout').addEventListener('click', () => { localStorage.removeItem('ec_currentCraftUser'); renderAll(); });
    return;
  }
  box.innerHTML = `
    <div class="auth-tabs"><button class="auth-tab active" data-craft-tab="login">පිවිසෙන්න</button><button class="auth-tab" data-craft-tab="register">ලියාපදිංචි වන්න</button></div>
    <form class="stack-form" id="craftLoginForm">
      <label>ඊමේල් ලිපිනය<input type="email" id="craftLoginEmail" required placeholder="you@example.com"></label>
      <label>මුරපදය<input type="password" id="craftLoginPass" required placeholder="මුරපදය"></label>
      <button class="btn primary full" type="submit">Earn Craft පිවිසෙන්න</button>
    </form>
    <form class="stack-form" id="craftRegisterForm" hidden>
      <label>නම<input type="text" id="craftRegName" required placeholder="ඔබගේ නම"></label>
      <label>ඊමේල් ලිපිනය<input type="email" id="craftRegEmail" required placeholder="you@example.com"></label>
      <label>මුරපදය<input type="password" id="craftRegPass" required placeholder="මුරපදය"></label>
      <button class="btn primary full" type="submit">Earn Craft ගිණුම සාදන්න</button>
    </form>
    <p class="small-note">මෙම login එක Earn Craft video buying සඳහා පමණි.</p>`;
  document.querySelectorAll('[data-craft-tab]').forEach(btn=>btn.addEventListener('click',()=>{
    document.querySelectorAll('[data-craft-tab]').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('craftLoginForm').hidden = btn.dataset.craftTab !== 'login';
    document.getElementById('craftRegisterForm').hidden = btn.dataset.craftTab !== 'register';
  }));
  document.getElementById('craftLoginForm').addEventListener('submit', e=>{
    e.preventDefault();
    const email = document.getElementById('craftLoginEmail').value.trim().toLowerCase();
    const pass = document.getElementById('craftLoginPass').value;
    const users = store.get('ec_craftUsers', []);
    const found = users.find(u=>u.email===email && u.pass===pass);
    if(!found) return alert('Earn Craft ගිණුම් තොරතුරු නිවැරදි නොවේ.');
    setCurrentCraftUser({name:found.name,email:found.email}); renderAll();
  });
  document.getElementById('craftRegisterForm').addEventListener('submit', e=>{
    e.preventDefault();
    const name = document.getElementById('craftRegName').value.trim();
    const email = document.getElementById('craftRegEmail').value.trim().toLowerCase();
    const pass = document.getElementById('craftRegPass').value;
    const users = store.get('ec_craftUsers', []);
    if(users.some(u=>u.email===email)) return alert('මෙම ඊමේල් ලිපිනයෙන් Earn Craft ගිණුමක් දැනටමත් ඇත.');
    users.push({id:id(),name,email,pass,createdAt:new Date().toISOString()});
    store.set('ec_craftUsers', users);
    setCurrentCraftUser({name,email}); renderAll();
  });
}

function renderCraftDashboard(){
  const box = document.getElementById('craftDashboard');
  if(!box) return;
  const user = currentCraftUser();
  if(!user){
    box.innerHTML = `<h3>Earn Craft video buying dashboard</h3><p>වීඩියෝ access request කිරීමට පළමුව Earn Craft ගිණුමෙන් login වන්න.</p>`;
    return;
  }
  const requests = store.get('ec_craftRequests', []).filter(r=>r.userEmail===user.email);
  const approved = requests.filter(r=>r.status==='approved').length;
  const pending = requests.filter(r=>r.status==='pending').length;
  box.innerHTML = `
    <h3>මගේ Earn Craft dashboard</h3>
    <p>අනුමත වීඩියෝ: <strong>${approved}</strong> | බලාපොරොත්තුවෙන්: <strong>${pending}</strong></p>
    ${requests.length ? `<div class="admin-list">${requests.map(r=>`<div class="admin-item"><div><strong>${r.videoTitle}</strong><p>${new Date(r.date).toLocaleDateString('si-LK')}</p></div><span class="status-pill ${requestStatusClass(r.status)}">${statusText(r.status)}</span></div>`).join('')}</div>` : `<div class="empty-state">ඔබ තවම වීඩියෝ request කර නැත.</div>`}
  `;
}

function renderCraftVideos(){
  const grid = document.getElementById('craftVideoGrid');
  if(!grid) return;
  const videos = store.get('ec_craftVideos', defaultCraftVideos);
  const user = currentCraftUser();
  const requests = store.get('ec_craftRequests', []);
  grid.innerHTML = videos.map((v, i)=>{
    const req = user ? requests.find(r=>r.userEmail===user.email && r.videoId===v.id) : null;
    const approved = req?.status === 'approved';
    const message = user ? `ආයුබෝවන්, මගේ නම ${user.name}. මට Earn Craft වීඩියෝවක් සඳහා ප්‍රවේශය අවශ්‍යයි. වීඩියෝව: ${v.title}. මිල: ${v.price}. කරුණාකර payment confirmation සහ access විස්තර ලබා දෙන්න.` : '';
    return `<article class="video-card reveal show">
      <div class="thumb">පාඩම ${String(i+1).padStart(2,'0')}</div>
      <h3>${v.title}</h3>
      <p>${v.desc}</p>
      <div class="video-meta"><span>${moneySafe(v.price)}</span><span>${v.level || 'මූලික'}</span></div>
      <div class="card-actions">
        ${!user ? `<a class="btn secondary" href="#craft">පළමුව login වන්න</a>` : approved ? `<a class="btn primary" href="${v.url || '#'}" target="_blank" rel="noopener">වීඩියෝව විවෘත කරන්න</a>` : req ? `<span class="status-pill ${requestStatusClass(req.status)}">${statusText(req.status)}</span>` : `<button class="btn primary" data-request-video="${v.id}">ප්‍රවේශය ඉල්ලන්න</button><a class="btn secondary" href="${whatsappUrl(message)}" target="_blank" rel="noopener">WhatsApp</a>`}
      </div>
      ${!approved ? `<p class="small-note">මෙම වීඩියෝව unlock වීමට පාලක අනුමැතිය අවශ්‍ය වේ.</p>` : `<p class="small-note">ඔබට මෙම වීඩියෝව සඳහා access ඇත.</p>`}
    </article>`;
  }).join('');
  document.querySelectorAll('[data-request-video]').forEach(btn=>btn.addEventListener('click',()=>requestCraftVideo(btn.dataset.requestVideo)));
}
function requestCraftVideo(videoId){
  const user = currentCraftUser();
  if(!user) return alert('පළමුව Earn Craft ගිණුමෙන් login වන්න.');
  const videos = store.get('ec_craftVideos', []);
  const video = videos.find(v=>v.id===videoId);
  const requests = store.get('ec_craftRequests', []);
  if(requests.some(r=>r.userEmail===user.email && r.videoId===videoId && r.status !== 'rejected')) return alert('මෙම වීඩියෝව සඳහා request එකක් දැනටමත් ඇත.');
  requests.push({id:id(), userName:user.name, userEmail:user.email, videoId, videoTitle:video.title, price:video.price, status:'pending', date:new Date().toISOString()});
  store.set('ec_craftRequests', requests);
  window.open(whatsappUrl(`ආයුබෝවන්, මගේ නම ${user.name}. මට Earn Craft වීඩියෝවක් සඳහා ප්‍රවේශය අවශ්‍යයි. වීඩියෝව: ${video.title}. මිල: ${video.price}. කරුණාකර payment confirmation සහ access විස්තර ලබා දෙන්න.`),'_blank');
  renderAll();
}

function renderHubAuth(){
  const box = document.getElementById('hubAuthBox');
  if(!box) return;
  const user = currentHubUser();
  if(user){
    box.innerHTML = `<div class="locked-box"><h3>${user.name}</h3><p>ඔබ Earn Hub lifetime access ගිණුමෙන් login වී ඇත.</p><button class="btn secondary full" id="hubLogout">පිටවන්න</button></div>`;
    document.getElementById('hubLogout').addEventListener('click',()=>{localStorage.removeItem('ec_currentHubUser');renderAll();});
    return;
  }
  box.innerHTML = `
    <div class="auth-tabs"><button class="auth-tab active" data-hub-tab="login">පිවිසෙන්න</button><button class="auth-tab" data-hub-tab="register">ලියාපදිංචි වන්න</button></div>
    <form class="stack-form" id="hubLoginForm">
      <label>ඊමේල් ලිපිනය<input type="email" id="hubLoginEmail" required placeholder="you@example.com"></label>
      <label>මුරපදය<input type="password" id="hubLoginPass" required placeholder="මුරපදය"></label>
      <button class="btn primary full" type="submit">Earn Hub පිවිසෙන්න</button>
    </form>
    <form class="stack-form" id="hubRegisterForm" hidden>
      <label>නම<input type="text" id="hubRegName" required placeholder="ඔබගේ නම"></label>
      <label>ඊමේල් ලිපිනය<input type="email" id="hubRegEmail" required placeholder="you@example.com"></label>
      <label>මුරපදය<input type="password" id="hubRegPass" required placeholder="මුරපදය"></label>
      <button class="btn primary full" type="submit">Earn Hub ගිණුම සාදන්න</button>
    </form>
    <p class="small-note">මෙම login එක Earn Hub lifetime access සඳහා පමණි.</p>`;
  document.querySelectorAll('[data-hub-tab]').forEach(btn=>btn.addEventListener('click',()=>{
    document.querySelectorAll('[data-hub-tab]').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('hubLoginForm').hidden = btn.dataset.hubTab !== 'login';
    document.getElementById('hubRegisterForm').hidden = btn.dataset.hubTab !== 'register';
  }));
  document.getElementById('hubLoginForm').addEventListener('submit', e=>{
    e.preventDefault();
    const email = document.getElementById('hubLoginEmail').value.trim().toLowerCase();
    const pass = document.getElementById('hubLoginPass').value;
    const users = store.get('ec_hubUsers', []);
    const found = users.find(u=>u.email===email && u.pass===pass);
    if(!found) return alert('Earn Hub ගිණුම් තොරතුරු නිවැරදි නොවේ.');
    setCurrentHubUser({name:found.name,email:found.email}); renderAll();
  });
  document.getElementById('hubRegisterForm').addEventListener('submit', e=>{
    e.preventDefault();
    const name = document.getElementById('hubRegName').value.trim();
    const email = document.getElementById('hubRegEmail').value.trim().toLowerCase();
    const pass = document.getElementById('hubRegPass').value;
    const users = store.get('ec_hubUsers', []);
    if(users.some(u=>u.email===email)) return alert('මෙම ඊමේල් ලිපිනයෙන් Earn Hub ගිණුමක් දැනටමත් ඇත.');
    users.push({id:id(),name,email,pass,createdAt:new Date().toISOString()});
    store.set('ec_hubUsers', users);
    setCurrentHubUser({name,email}); renderAll();
  });
}
function getHubRequestFor(user){
  if(!user) return null;
  return store.get('ec_hubRequests', []).find(r=>r.userEmail===user.email);
}
function hubApproved(user){ return getHubRequestFor(user)?.status === 'approved'; }
function renderHubDashboard(){
  const dash = document.getElementById('hubDashboard');
  const area = document.getElementById('hubLockedArea');
  if(!dash || !area) return;
  const user = currentHubUser();
  if(!user){
    dash.innerHTML = `<h3>Earn Hub lifetime dashboard</h3><p>Earn Hub micro jobs සහ hub videos බලීමට වෙනම Earn Hub ගිණුමෙන් login වන්න.</p>`;
    area.innerHTML = `<div class="locked-box"><h3>🔒 Earn Hub lock කර ඇත</h3><p>Login වී lifetime access request එකක් යවන්න.</p></div>`;
    return;
  }
  const req = getHubRequestFor(user);
  dash.innerHTML = `
    <h3>මගේ Earn Hub dashboard</h3>
    <p>ගිණුම: <strong>${user.name}</strong></p>
    ${req ? `<span class="status-pill ${requestStatusClass(req.status)}">Lifetime access: ${statusText(req.status)}</span>` : `<span class="status-pill status-pending">Lifetime access request කර නැත</span>`}
    ${!req ? `<div class="card-actions"><button class="btn primary" id="requestHubBtn">ජීවිත කාලීන ප්‍රවේශය ඉල්ලන්න</button></div><p class="small-note">එක් payment confirmation එකක් WhatsApp මඟින් request වේ.</p>` : ''}
  `;
  const requestBtn = document.getElementById('requestHubBtn');
  if(requestBtn) requestBtn.addEventListener('click', requestHubLifetime);
  if(!req){
    area.innerHTML = `<div class="locked-box"><h3>🔒 Earn Hub content lock කර ඇත</h3><p>Lifetime access request යවා admin approval ලබාගන්න.</p></div>`;
  } else if(req.status === 'pending'){
    area.innerHTML = `<div class="locked-box"><h3>⏳ ඉල්ලීම පරීක්ෂා වෙමින් පවතී</h3><p>Admin approve කළ පසු Earn Hub videos සහ micro jobs මෙතැන පෙන්වයි.</p></div>`;
  } else if(req.status === 'rejected'){
    area.innerHTML = `<div class="locked-box"><h3>❌ ඉල්ලීම ප්‍රතික්ෂේප කර ඇත</h3><p>විස්තර සඳහා WhatsApp හරහා සම්බන්ධ වන්න.</p><a class="btn secondary" target="_blank" rel="noopener" href="${whatsappUrl('ආයුබෝවන්, මගේ Earn Hub lifetime request එක ගැන විස්තර අවශ්‍යයි.')}">WhatsApp කරන්න</a></div>`;
  } else {
    renderUnlockedHub(area);
  }
}
function requestHubLifetime(){
  const user = currentHubUser();
  if(!user) return alert('පළමුව Earn Hub login වන්න.');
  const requests = store.get('ec_hubRequests', []);
  if(requests.some(r=>r.userEmail===user.email)) return alert('ඔබගේ Earn Hub request එක දැනටමත් ඇත.');
  requests.push({id:id(), userName:user.name, userEmail:user.email, status:'pending', plan:'ජීවිත කාලීන ප්‍රවේශය', price:'LKR XXXX', date:new Date().toISOString()});
  store.set('ec_hubRequests', requests);
  window.open(whatsappUrl(`ආයුබෝවන්, මගේ නම ${user.name}. මට Earn Hub ජීවිත කාලීන ප්‍රවේශය අවශ්‍යයි. එක් payment confirmation එකක් සඳහා විස්තර ලබා දෙන්න.`),'_blank');
  renderAll();
}
function renderUnlockedHub(area){
  const videos = store.get('ec_hubVideos', defaultHubVideos);
  const jobs = store.get('ec_microJobs', defaultMicroJobs);
  area.innerHTML = `
    <div class="unlock-panel">
      <div class="dashboard-box"><h3>✅ Earn Hub unlock කර ඇත</h3><p>ඔබට Earn Hub hub videos සහ micro jobs බැලීමට lifetime demo access ඇත.</p></div>
      <div><h3>Earn Hub videos</h3><div class="cards-grid video-grid">${videos.map((v,i)=>`<article class="video-card"><div class="thumb hub-thumb">Hub ${String(i+1).padStart(2,'0')}</div><h3>${v.title}</h3><p>${v.desc}</p><div class="card-actions"><a class="btn primary" href="${v.url || '#'}" target="_blank" rel="noopener">වීඩියෝව බලන්න</a></div></article>`).join('')}</div></div>
      <div><h3>Micro jobs / කුඩා වැඩ</h3><div class="job-grid">${jobs.map(j=>`<article class="job-card"><strong>${j.category}</strong><h3>${j.title}</h3><p>${j.desc}</p><div class="video-meta"><span>${j.pay}</span><span>Demo</span></div></article>`).join('')}</div></div>
    </div>`;
}

function setupMenu(){
  const toggle = document.getElementById('menuToggle');
  const links = document.getElementById('navLinks');
  if(!toggle || !links) return;
  toggle.addEventListener('click',()=>{toggle.classList.toggle('active');links.classList.toggle('open');});
  links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{toggle.classList.remove('active');links.classList.remove('open');}));
}
function setupReveal(){
  const items = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('show'); observer.unobserve(e.target); } });
  },{threshold:.12});
  items.forEach(i=>observer.observe(i));
}
function setupContact(){
  const form = document.getElementById('contactForm');
  if(form) form.addEventListener('submit',e=>{e.preventDefault(); alert('ඔබගේ පණිවිඩය demo ලෙස සුරක්ෂිත විය. සැබෑ website එකකට backend එකක් අවශ්‍ය වේ.'); form.reset();});
}
function setupChatbot(){
  const toggle = document.getElementById('chatToggle');
  const win = document.getElementById('chatWindow');
  const close = document.getElementById('chatClose');
  const form = document.getElementById('chatForm');
  const input = document.getElementById('chatInput');
  const body = document.getElementById('chatBody');
  if(!toggle || !win) return;
  toggle.addEventListener('click',()=>win.classList.toggle('open'));
  close.addEventListener('click',()=>win.classList.remove('open'));
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const q = input.value.trim(); if(!q) return;
    body.insertAdjacentHTML('beforeend',`<div class="user-msg">${q.replace(/[<>]/g,'')}</div>`);
    input.value='';
    const answer = botAnswer(q);
    setTimeout(()=>{body.insertAdjacentHTML('beforeend',`<div class="bot-msg">${answer}</div>`); body.scrollTop=body.scrollHeight;},250);
  });
}
function botAnswer(q){
  const s = q.toLowerCase();
  if(s.includes('hub') || s.includes('ජීවිත') || s.includes('lifetime')) return 'Earn Hub සඳහා වෙනම login එකක් අවශ්‍යයි. එක payment confirmation request එකක් WhatsApp මඟින් යවා admin approve කළ පසු hub videos සහ micro jobs පෙන්වයි.';
  if(s.includes('video') || s.includes('වීඩියෝ')) return 'Earn Craft වීඩියෝ එකින් එක request කළ හැකිය. Login වී video card එකේ “ප්‍රවේශය ඉල්ලන්න” බොත්තම click කරන්න.';
  if(s.includes('admin') || s.includes('පාලක')) return 'පාලක panel එක admin.html තුළ ඇත. එහි Earn Craft section සහ Earn Hub section ලෙස වෙනම tabs දෙකක් ඇත.';
  if(s.includes('ආදාය') || s.includes('money') || s.includes('මුදල්')) return 'මෙය ආදායම සහතික කරන platform එකක් නොවේ. ප්‍රතිඵල ඔබගේ කුසලතා, කාලය, උත්සාහය සහ සැබෑ අවස්ථා මත රඳා පවතී.';
  return 'ඔබට Earn Craft video buying, Earn Hub lifetime access, micro jobs, login හෝ WhatsApp confirmation ගැන සිංහලෙන් අසන්න පුළුවන්.';
}
function renderAll(){
  renderCraftAuth(); renderCraftDashboard(); renderCraftVideos();
  renderHubAuth(); renderHubDashboard();
}

seedData();
document.getElementById('year').textContent = new Date().getFullYear();
setupMenu(); setupReveal(); setupContact(); setupChatbot();
renderAll();
