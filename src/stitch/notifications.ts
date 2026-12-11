// @ts-nocheck
/** شاشة الستيتش «الإشعارات»: مفاتيح القنوات والنغمة والوضع الهادئ والسجل مربوطة بنظام الجدولة (lib/notify). */
import { prayerFlags, setPrayerFlags, permission, playAdhan, stopAdhan, log, clearLog, schedule, cancelKind } from '../lib/notify';
import { getAyat, getSurahs, arDigits } from '../lib/quran';
const SW = 'rw_notif_sw';
const sw = () => { try { return JSON.parse(localStorage.getItem(SW) || '{}'); } catch (e) { return {}; } };
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const NAMES = ['الأذان الأول', 'الأذان الثاني', 'الأذان الثالث', 'الأذان الرابع'];

async function syncWird(on) {
  cancelKind('wird'); if (!on) return;
  const A = await getAyat(), S = await getSurahs(), a = A[Math.floor(Math.random() * A.length)];
  const d = new Date(); d.setHours(8, 0, 0, 0); if (d.getTime() <= Date.now()) d.setDate(d.getDate() + 1);
  schedule({ id: 'wird-daily', kind: 'wird', repeat: 'daily', at: d.getTime(), title: 'الورد القرآني — سورة ' + S[a[0] - 1][1] + ' آية ' + arDigits(a[1]), body: a[5] });
}

export function runNotifications() {
  const $ = (id) => document.getElementById(id);
  const sws = [...document.querySelectorAll('[role="switch"]')], by = (l) => sws.find((b) => b.getAttribute('aria-label') === l);
  const state = sw(), pf = prayerFlags();
  const paint = (b, next) => { b.setAttribute('aria-checked', String(next)); const k = b.querySelector('span'); b.classList.toggle('bg-light-primary', next); b.classList.toggle('justify-start', next); b.classList.toggle('bg-light-surface-container-highest', !next); b.classList.toggle('border', !next); b.classList.toggle('border-light-outline-variant', !next); b.classList.toggle('justify-end', !next); if (k) { k.classList.toggle('bg-light-on-primary', next); k.classList.toggle('bg-light-on-surface', !next); } };
  sws.forEach((b) => b.addEventListener('click', () => paint(b, b.getAttribute('aria-checked') !== 'true')));
  const set = (b, on) => { if (b) paint(b, on); };
  // الحالة المحفوظة تُطبَّق بنقر برمجي قبل ربط المستمع (فيتبدّل الشكل فقط)
  const adhan = by('تنبيهات الأذان'), follow = by('متابعة الصلاة'), occ = by('المناسبات وأحداث التقويم'), wird = by('الورد القرآني'), quiet = $('quiet-mode-switch'), exFajr = by('استثناء أذان الفجر');
  set(adhan, !!(pf.fajr || pf.dhuhr || pf.maghrib)); set(follow, state.follow !== false); set(occ, state.occ !== false); set(wird, !!state.wird); set(quiet, localStorage.getItem('rw_notif_mute') === '1'); set(exFajr, pf.fajr !== false);
  const save = (k, v) => { const s = sw(); s[k] = v; localStorage.setItem(SW, JSON.stringify(s)); };
  const bind = (b, fn) => { if (b) b.addEventListener('click', () => { const on = b.getAttribute('aria-checked') === 'true'; permission(); fn(on); }); };
  bind(adhan, (on) => { const f = prayerFlags(); const all = on; setPrayerFlags({ fajr: all && (exFajr ? exFajr.getAttribute('aria-checked') === 'true' : true), dhuhr: all, maghrib: all }); });
  bind(exFajr, (on) => { const f = prayerFlags(); setPrayerFlags({ ...f, fajr: on }); });
  bind(follow, (on) => save('follow', on));
  bind(occ, (on) => save('occ', on));
  bind(wird, (on) => { save('wird', on); syncWird(on); });
  bind(quiet, (on) => { localStorage.setItem('rw_notif_mute', on ? '1' : '0'); const d = $('quiet-mode-desc'); if (d) d.textContent = on ? 'مفعّل — لا يُشغَّل صوت الأذان، تنبيه صامت فقط' : 'متوقف — يُشغَّل الأذان في وقته'; });
  // النغمات = الأذانات الأربعة
  const opts = [...document.querySelectorAll('.sound-option')]; let idx = +(localStorage.getItem('rw_azan_idx') || 3);
  opts.forEach((o, i) => { const t = o.querySelectorAll('span'); if (t[0]) t[0].textContent = NAMES[i]; if (t[1]) t[1].textContent = i === 3 ? 'الصوت الافتراضي لتنبيهات الصلاة' : 'من أصوات روافد ك'; o.setAttribute('data-sound', NAMES[i]); });
  const mark = () => opts.forEach((o, i) => { const a = i === idx; o.setAttribute('aria-checked', String(a)); o.classList.toggle('bg-light-surface-container-low', a); const title = o.querySelector('.sound-title'); if (title) { title.classList.toggle('text-light-primary', a); title.classList.toggle('text-light-on-surface', !a); } const ck = o.querySelector('.sound-check'); if (ck) ck.classList.toggle('hidden', !a); });
  mark();
  opts.forEach((o, i) => o.addEventListener('click', () => { idx = i; localStorage.setItem('rw_azan_idx', String(i)); localStorage.removeItem('rw_azan_custom'); mark(); setPrayerFlags(prayerFlags()); }));
  const pb = $('preview-sound-btn'), pl = $('preview-sound-label'), pi = $('preview-sound-icon'); let playing = false;
  if (pb) pb.addEventListener('click', () => { if (playing) { stopAdhan(); playing = false; pl.textContent = 'تجربة الصوت'; pi.textContent = 'volume_up'; return; } const a = playAdhan(idx); playing = true; pl.textContent = 'إيقاف التجربة'; pi.textContent = 'graphic_eq'; if (a) a.onended = () => { playing = false; pl.textContent = 'تجربة الصوت'; pi.textContent = 'volume_up'; }; });
  // السجل
  const list = $('notif-log-list'), tpl = list.children[0] && list.children[0].cloneNode(true);
  const draw = () => { const l = log(); list.innerHTML = ''; if (!l.length) { list.innerHTML = '<div class="p-gutter-lg text-center font-body text-body-md text-light-on-surface-variant">سجل الإشعارات فارغ</div>'; return; }
    l.forEach((x) => { const r = tpl.cloneNode(true), s = r.querySelectorAll('span'); s[0].textContent = x.t; s[1].textContent = new Date(x.at).toLocaleString('ar', { weekday: 'short', hour: 'numeric', minute: '2-digit' }); list.appendChild(r); }); };
  draw(); const clr = $('clear-log-btn'); if (clr) clr.addEventListener('click', () => { clearLog(); draw(); });
  const iv = setInterval(draw, 20000);
  const pill = $('notif-status-pill'); if (pill) pill.textContent = ('Notification' in window && Notification.permission === 'granted') ? 'مفعّلة' : 'اسمح بالإشعارات';
  return () => { clearInterval(iv); stopAdhan(); };
}
