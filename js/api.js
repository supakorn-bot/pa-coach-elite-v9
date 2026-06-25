const SETTINGS_KEY='pa_elite_v9_settings';
function $(id){return document.getElementById(id)}
function getSettings(){return JSON.parse(localStorage.getItem(SETTINGS_KEY)||'{}')}
function saveSettings(){localStorage.setItem(SETTINGS_KEY,JSON.stringify({url:$('apiUrl').value.trim(),secret:$('apiSecret').value.trim()}));setStatus('settingsStatus','บันทึกค่าแล้ว',true)}
async function cloudApi(action,payload={}){const s=getSettings();if(!s.url||!s.secret)throw new Error('ยังไม่ได้ตั้งค่า URL / Secret');const res=await fetch(s.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({action,secret:s.secret},payload))});return await res.json()}
function setStatus(id,msg,ok){const el=$(id);if(!el)return;el.className='status '+(ok?'ok':'warn');el.textContent=msg}
async function testApi(){try{const r=await cloudApi('ping');if(!r.ok)throw new Error(r.error||'API error');setStatus('settingsStatus','เชื่อมต่อสำเร็จ: '+r.version,true);$('apiBadge').className='badge ok';$('apiBadge').textContent='API Connected '+r.version}catch(e){setStatus('settingsStatus','เชื่อมต่อไม่ได้: '+e.message,false);$('apiBadge').className='badge warn';$('apiBadge').textContent='API Error'}}
function initSettings(){const s=getSettings();$('apiUrl').value=s.url||'';$('apiSecret').value=s.secret||''}
