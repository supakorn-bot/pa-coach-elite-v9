const PA_COACH_WEB_VERSION = {
  name: 'PA Coach ELITE',
  version: 'v13.0.0',
  buildDate: '2026-07-20',
  buildTime: '16:00 TH',
  release: 'Scenario Engine + HTF Context Filter + Core Decision Architecture',
  notes: [
    'เพิ่ม Scenario Engine: Pullback, Breakout + Retest และ Reversal',
    'เพิ่ม Higher Timeframe Context: Trend, Location และ Confirmation',
    'เพิ่มสถานะตัดสินใจ WAIT / READY / INVALID',
    'แยก Decision, Scenario, Market Structure และ Risk ออกจาก UI',
    'คง Google Sheet, Telegram, Alerts และ Journal เดิม'
  ]
};
function renderVersionInfo(apiVersion){const v=PA_COACH_WEB_VERSION;document.title=`${v.name} ${v.version}`;const sideBox=document.getElementById('versionBox');if(sideBox){sideBox.innerHTML=`<div class="versionTitle">Version</div><div><b>${v.version}</b></div><div>Build: ${v.buildDate}</div><div>API: ${apiVersion || localStorage.getItem('paCoachApiVersion') || '-'}</div>`}const dashBox=document.getElementById('dashVersion');if(dashBox){dashBox.innerHTML=`<h3>System Version</h3><div class="bigline">${v.version}</div><p>${v.release}</p><p class="muted">Build: ${v.buildDate} ${v.buildTime}</p><p class="muted">API: ${apiVersion || localStorage.getItem('paCoachApiVersion') || '-'}</p>`}const notes=document.getElementById('versionNotes');if(notes){notes.innerHTML=v.notes.map(n=>`<li>${n}</li>`).join('')}}
