async function loadAlerts(){
  try{
    const r=await api('listPriceAlerts');
    if(!r.ok)throw new Error(r.error);
    renderAlerts(r.alerts||[]);
    setStatus('alertStatus','โหลด Alerts แล้ว '+(r.alerts||[]).length+' รายการ',true)
  }catch(e){setStatus('alertStatus',e.message,false)}
}

function conditionLabel(condition, target){
  const c=String(condition||'').toLowerCase();
  if(c==='gte') return '🟢 ราคา ≥ '+target;
  if(c==='lte') return '🔴 ราคา ≤ '+target;
  return condition || '-';
}

function statusLabel(status){
  const s=String(status||'').toUpperCase();
  if(s==='ACTIVE') return '⏳ กำลังรอ';
  if(s==='TRIGGERED') return '✅ แจ้งแล้ว';
  if(s==='DISABLED') return '⛔ ปิดอยู่';
  if(s==='CANCELLED') return '❌ ยกเลิก';
  return status || '-';
}

function renderAlerts(rows){
  $('alertsBody').innerHTML='';
  rows.forEach(a=>{
    $('alertsBody').innerHTML+=`<tr>
      <td>${a.symbol||''}</td>
      <td>${conditionLabel(a.condition,a.targetPrice)}</td>
      <td>${a.targetPrice||''}</td>
      <td>${a.currentPrice||''}</td>
      <td>${statusLabel(a.status)}</td>
      <td>${a.message||''}</td>
    </tr>`
  })
}

async function addAlert(){
  try{
    const alert={symbol:$('alertSymbol').value,apiSymbol:$('alertApiSymbol').value,market:$('alertSymbol').value==='XAUUSD'?'Gold':'Forex',timeframe:'H4',condition:$('alertCondition').value,targetPrice:Number($('alertTarget').value),message:$('alertMessage').value,status:'ACTIVE'};
    const r=await api('upsertPriceAlert',{alert});
    if(!r.ok)throw new Error(r.error);
    await loadAlerts()
  }catch(e){setStatus('alertStatus',e.message,false)}
}

async function checkAlerts(){
  try{
    const r=await api('checkPriceAlerts');
    if(!r.ok)throw new Error(r.error);
    setStatus('alertStatus','เช็กราคาแล้ว | แจ้งเตือนใหม่: '+(r.triggered||0),true);
    await loadAlerts()
  }catch(e){setStatus('alertStatus',e.message,false)}
}
