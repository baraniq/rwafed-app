// @ts-nocheck
/**
 * شاشة الستيتش «صوت الأذان»: أصوات الأذان الأربعة نفسها من روافد ك (audio/azan_1..4.mp3)، استماع حقيقي، واختيار يُحفظ
 * (rw_azan_idx) أو ملف صوتي من الهاتف يُحفظ على الجهاز (IndexedDB rwaz، ومفتاحه rw_azan_custom) كما في روافد ك.
 */
const NAMES = ['الأذان الأول', 'الأذان الثاني', 'الأذان الثالث', 'الأذان الرابع'];
const db = () => new Promise((res, rej) => { const r = indexedDB.open('rwaz', 1); r.onupgradeneeded = () => r.result.createObjectStore('f', { keyPath: 'id' }); r.onsuccess = () => res(r.result); r.onerror = rej; });
const put = (f) => db().then((d) => new Promise((res, rej) => { const t = d.transaction('f', 'readwrite'); t.objectStore('f').put(f); t.oncomplete = res; t.onerror = rej; }));
const get = (id) => db().then((d) => new Promise((res) => { const q = d.transaction('f').objectStore('f').get(id); q.onsuccess = () => res(q.result); q.onerror = () => res(null); })).catch(() => null);

export function runAdhanSound() {
  const status = document.getElementById('adhan-preview-status'), fileIn = document.getElementById('phone-adhan-file'), label = document.getElementById('phone-adhan-label');
  const radios = [...document.querySelectorAll('input[name="adhan-voice"]')], btns = [...document.querySelectorAll('.adhan-preview-btn')];
  let audio = null, active = null, url = null;
  const stop = () => { if (audio) { try { audio.pause(); } catch (e) {} audio = null; } if (url) { URL.revokeObjectURL(url); url = null; } btns.forEach((b) => { b.querySelector('.material-symbols-outlined').textContent = 'play_arrow'; b.querySelector('span:last-child').textContent = 'استماع'; }); active = null; };
  const lab = (i) => NAMES[i];
  // الأسماء كما في روافد ك (بلا أسماء أماكن)
  radios.forEach((r, i) => { r.value = lab(i); const sp = r.parentElement.querySelector('span'); if (sp) sp.textContent = lab(i); });
  let idx = +(localStorage.getItem('rw_azan_idx') || 3), custom = localStorage.getItem('rw_azan_custom');
  const paint = () => { radios.forEach((r, i) => { r.checked = !custom && i === idx; }); status.textContent = custom ? 'المعتمد: صوت من الهاتف' : 'المعتمد: ' + lab(idx); };
  paint();
  get(custom).then((f) => { if (custom && f) label.textContent = 'الملف المختار: ' + f.name; });
  radios.forEach((r, i) => r.addEventListener('change', () => { idx = i; custom = null; localStorage.setItem('rw_azan_idx', String(i)); localStorage.removeItem('rw_azan_custom'); paint(); }));
  btns.forEach((b, i) => b.addEventListener('click', () => {
    const was = active === b; stop(); if (was) { paint(); return; }
    active = b; audio = new Audio('/audio/azan_' + (i + 1) + '.mp3'); audio.onended = () => { stop(); paint(); };
    audio.play().catch(() => { status.textContent = 'تعذّر تشغيل الصوت'; stop(); });
    b.querySelector('.material-symbols-outlined').textContent = 'stop'; b.querySelector('span:last-child').textContent = 'إيقاف'; status.textContent = 'جارٍ الاستماع: ' + lab(i);
  }));
  fileIn.addEventListener('change', async (e) => {
    const f = e.target.files && e.target.files[0]; if (!f) return;
    const id = 'f' + Date.now().toString(36); await put({ id, name: f.name, blob: f });
    custom = id; localStorage.setItem('rw_azan_custom', id); label.textContent = 'الملف المختار: ' + f.name; paint();
    stop(); url = URL.createObjectURL(f); audio = new Audio(url); audio.play().catch(() => {});
  });
  return stop;
}
