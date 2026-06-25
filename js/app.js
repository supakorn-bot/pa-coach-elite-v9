document.querySelectorAll('.nav').forEach(b=>b.onclick=()=>openPage(b.dataset.page));
function openPage(page){document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.page===page));document.querySelectorAll('.page').forEach(s=>s.classList.toggle('active',s.id===page));window.scrollTo({top:0,behavior:'smooth'})}
function todayStr(){return new Date().toISOString().slice(0,10)}
function nowTime(){const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
function uid(prefix){return prefix+'_'+todayStr().replaceAll('-','')+'_'+Date.now()}
window.addEventListener('load',()=>{initSettings();document.querySelectorAll('.gcheck,#gDirection,#gEntry,#gSL,#gTP1,#gTP2').forEach(el=>el.addEventListener('input',evaluateGuardian));evaluateGuardian()});
