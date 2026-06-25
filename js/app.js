function goPage(id){document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id===id));document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.page===id));window.scrollTo(0,0)}
document.querySelectorAll('.nav').forEach(b=>b.onclick=()=>goPage(b.dataset.page));
function init(){if(typeof renderVersionInfo==='function')renderVersionInfo();const s=getSettings();if($('apiUrl'))$('apiUrl').value=s.url||'';if($('apiSecret'))$('apiSecret').value=s.secret||'';['entry','sl','tp1','tp2','tp3','direction',...Object.keys(scoreMap)].forEach(id=>{const el=$(id); if(el) el.addEventListener('input',evaluateGuardian); if(el) el.addEventListener('change',evaluateGuardian)});evaluateGuardian(); if(s.url&&s.secret)testApi().catch(()=>{});}
init();
