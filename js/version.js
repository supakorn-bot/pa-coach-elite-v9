const PA_COACH_WEB_VERSION = {
  name: 'PA Coach ELITE v9',
  version: 'v9.0.2',
  buildDate: '2026-06-25',
  buildTime: '20:15 TH',
  release: 'Alerts ภาษาไทย + Status อ่านง่าย + Version Manager',
  notes: [
    'เปลี่ยน gte/lte เป็นภาษาไทย: ราคา ≥ เป้า / ราคา ≤ เป้า',
    'เปลี่ยน ACTIVE เป็น กำลังรอ และ TRIGGERED เป็น แจ้งแล้ว',
    'ปรับหัวตาราง Alerts ให้อ่านง่ายขึ้น',
    'คง API v4.0.1 เดิม ใช้ Google Sheet และ Telegram ต่อได้ทันที'
  ]
};

function renderVersionInfo(apiVersion){
  const v = PA_COACH_WEB_VERSION;
  document.title = `${v.name} ${v.version}`;

  const sideBox = document.getElementById('versionBox');
  if(sideBox){
    sideBox.innerHTML = `
      <div class="versionTitle">Version</div>
      <div><b>${v.version}</b></div>
      <div>Build: ${v.buildDate}</div>
      <div>API: ${apiVersion || localStorage.getItem('paCoachApiVersion') || '-'}</div>
    `;
  }

  const dashBox = document.getElementById('dashVersion');
  if(dashBox){
    dashBox.innerHTML = `
      <h3>System Version</h3>
      <div class="bigline">${v.version}</div>
      <p>${v.release}</p>
      <p class="muted">Build: ${v.buildDate} ${v.buildTime}</p>
      <p class="muted">API: ${apiVersion || localStorage.getItem('paCoachApiVersion') || '-'}</p>
    `;
  }

  const notes = document.getElementById('versionNotes');
  if(notes){
    notes.innerHTML = v.notes.map(n => `<li>${n}</li>`).join('');
  }
}
