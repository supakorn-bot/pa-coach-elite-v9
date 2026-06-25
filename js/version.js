const PA_COACH_WEB_VERSION = {
  name: 'PA Coach ELITE v9',
  version: 'v9.0.1',
  buildDate: '2026-06-25',
  buildTime: '17:45 TH',
  release: 'Guardian + Alerts + Journal + Version Manager',
  notes: [
    'เพิ่ม Version Manager ให้เห็นเวอร์ชันเว็บชัดเจน',
    'แสดง API Version หลังทดสอบ API',
    'เพิ่ม Build Date และ Release Note',
    'ช่วยเช็กว่า GitHub Pages โหลดไฟล์ล่าสุดหรือยัง'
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
