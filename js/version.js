const PA_COACH_WEB_VERSION = {
  name: 'PA Coach ELITE v10',
  version: 'v10.0.1',
  buildDate: '2026-07-09',
  buildTime: '16:00 TH',
  release: 'Multi-Timeframe Engine + Sweep/BOS + AUDUSD + FOMO Guard',
  notes: [
    'เพิ่ม Trading Style: Swing D1→H4→M15, Day Trade H4→H1→M5, Fast H1→M15→M1',
    'เพิ่ม AUDUSD และ BTCUSD ใน Symbol Pack',
    'ปรับ Guardian เป็น PA Flow: Bias → Sweep → BOS → Zone → Trigger → RR',
    'เพิ่ม FOMO Guard: ถ้าราคาหนี Zone ระบบขึ้น DON\'T CHASE',
    'คง Google Sheet และ Telegram API เดิม ใช้งานต่อได้'
  ]
};
function renderVersionInfo(apiVersion){const v=PA_COACH_WEB_VERSION;document.title=`${v.name} ${v.version}`;const sideBox=document.getElementById('versionBox');if(sideBox){sideBox.innerHTML=`<div class="versionTitle">Version</div><div><b>${v.version}</b></div><div>Build: ${v.buildDate}</div><div>API: ${apiVersion || localStorage.getItem('paCoachApiVersion') || '-'}</div>`}const dashBox=document.getElementById('dashVersion');if(dashBox){dashBox.innerHTML=`<h3>System Version</h3><div class="bigline">${v.version}</div><p>${v.release}</p><p class="muted">Build: ${v.buildDate} ${v.buildTime}</p><p class="muted">API: ${apiVersion || localStorage.getItem('paCoachApiVersion') || '-'}</p>`}const notes=document.getElementById('versionNotes');if(notes){notes.innerHTML=v.notes.map(n=>`<li>${n}</li>`).join('')}}
