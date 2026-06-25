const API_KEY='paCoachEliteV9Settings';
const $=id=>document.getElementById(id);
function getSettings(){return JSON.parse(localStorage.getItem(API_KEY)||'{}')}
function setStatus(id,msg,ok){const el=$(id); if(!el)return; el.className='status '+(ok?'ok':'err'); el.textContent=msg;}
async function api(action,payload={}){const s=getSettings(); if(!s.url||!s.secret) throw new Error('ยังไม่ได้ตั้งค่า API URL / Secret'); const res=await fetch(s.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({...payload,action,secret:s.secret})}); return await res.json();}
function saveSettings(){localStorage.setItem(API_KEY,JSON.stringify({url:$('apiUrl').value.trim(),secret:$('apiSecret').value.trim()})); setStatus('settingsStatus','บันทึกค่าแล้ว',true)}
async function testApi(){try{const r=await api('ping'); if(!r.ok) throw new Error(r.error); localStorage.setItem('paCoachApiVersion', r.version || '-'); if(typeof renderVersionInfo==='function')renderVersionInfo(r.version); $('apiBadge').className='badge ok'; $('apiBadge').textContent='API Connected '+r.version; setStatus('settingsStatus','เชื่อมต่อสำเร็จ: '+r.version,true)}catch(e){setStatus('settingsStatus',e.message,false)}}
async function testTelegram(){try{const r=await api('telegramTest'); if(!r.ok) throw new Error(r.error); setStatus('settingsStatus','ส่ง Telegram สำเร็จ',true)}catch(e){setStatus('settingsStatus',e.message,false)}}
