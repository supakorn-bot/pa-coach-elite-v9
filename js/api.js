const API_KEY = 'paCoachEliteV10Settings';
const LEGACY_API_KEY = 'paCoachEliteV9Settings';

// ใส่ค่า Default ตรงนี้ได้เลย ถ้าต้องการให้เว็บเติมให้ตอนเปิดหน้า
// หมายเหตุ: ถ้าเว็บเป็น GitHub Public คนอื่นจะเห็น URL/Secret ในไฟล์นี้
const DEFAULT_API_URL = '';
const DEFAULT_API_SECRET = 'PA_COACH_SECRET';

const $ = id => document.getElementById(id);

function safeJson(text, fallback = {}) {
  try { return JSON.parse(text || ''); } catch (e) { return fallback; }
}

function getSettings() {
  const saved = safeJson(localStorage.getItem(API_KEY), null);
  if (saved && (saved.url || saved.secret)) return saved;

  const legacy = safeJson(localStorage.getItem(LEGACY_API_KEY), null);
  if (legacy && (legacy.url || legacy.secret)) {
    localStorage.setItem(API_KEY, JSON.stringify(legacy));
    return legacy;
  }

  return { url: DEFAULT_API_URL, secret: DEFAULT_API_SECRET };
}

function saveSettings() {
  const url = $('apiUrl') ? $('apiUrl').value.trim() : '';
  const secret = $('apiSecret') ? $('apiSecret').value.trim() : '';
  localStorage.setItem(API_KEY, JSON.stringify({ url, secret }));
  setStatus('settingsStatus', 'บันทึกค่าแล้ว เปิดครั้งหน้าระบบจะเติมให้อัตโนมัติ', true);
}

function clearSettings() {
  localStorage.removeItem(API_KEY);
  localStorage.removeItem(LEGACY_API_KEY);
  localStorage.removeItem('paCoachApiVersion');
  if ($('apiUrl')) $('apiUrl').value = DEFAULT_API_URL;
  if ($('apiSecret')) $('apiSecret').value = DEFAULT_API_SECRET;
  if ($('apiBadge')) {
    $('apiBadge').className = 'badge warn';
    $('apiBadge').textContent = 'API ยังไม่ได้ทดสอบ';
  }
  setStatus('settingsStatus', 'ล้างค่าแล้ว', true);
}

function applySettingsToForm() {
  const s = getSettings();
  if ($('apiUrl')) $('apiUrl').value = s.url || '';
  if ($('apiSecret')) $('apiSecret').value = s.secret || '';
}

function setStatus(id, msg, ok) {
  const el = $(id);
  if (!el) return;
  el.className = 'status ' + (ok ? 'ok' : 'err');
  el.textContent = msg;
}

async function api(action, payload = {}) {
  const s = getSettings();
  if (!s.url || !s.secret) throw new Error('ยังไม่ได้ตั้งค่า API URL / Secret');

  const res = await fetch(s.url, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ ...payload, action, secret: s.secret })
  });

  let data;
  try { data = await res.json(); }
  catch (e) { throw new Error('API ตอบกลับไม่ใช่ JSON / ตรวจ Web App URL อีกครั้ง'); }

  return data;
}

async function testApi() {
  try {
    saveSettings();
    const r = await api('ping');
    if (!r.ok) throw new Error(r.error || 'API ping ไม่ผ่าน');
    localStorage.setItem('paCoachApiVersion', r.version || '-');
    if (typeof renderVersionInfo === 'function') renderVersionInfo(r.version);
    if ($('apiBadge')) {
      $('apiBadge').className = 'badge ok';
      $('apiBadge').textContent = 'API Connected ' + (r.version || 'OK');
    }
    setStatus('settingsStatus', 'เชื่อมต่อสำเร็จ: ' + (r.version || 'OK'), true);
  } catch (e) {
    setStatus('settingsStatus', e.message, false);
  }
}

async function testTelegram() {
  try {
    saveSettings();
    const r = await api('telegramTest');
    if (!r.ok) throw new Error(r.error || 'Telegram test ไม่ผ่าน');
    setStatus('settingsStatus', 'ส่ง Telegram สำเร็จ', true);
  } catch (e) {
    setStatus('settingsStatus', e.message, false);
  }
}
