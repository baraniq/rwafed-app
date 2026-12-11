// @ts-nocheck
/**
 * نظام جدولة الإشعارات: قائمة مجدولة (rw_sched) تُفحص كل ١٥ ثانية، وتُطلق إشعار المتصفح (أو لوحة داخل التطبيق)،
 * وتشغّل صوت الأذان المختار للصلوات. وإن وُجد مكوّن Capacitor LocalNotifications (في حزمة الأندرويد) يُجدوَل أيضاً
 * أصلياً ليرنّ والتطبيق مغلق.
 */
import { prayerTimes, PRAYER_AR, SHIA_NAME } from './prayer';
const KEY = 'rw_sched', PRAYS = 'rw_notif_prayers', LOG = 'rw_notif_log';
export const list = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } };
const save = (l) => localStorage.setItem(KEY, JSON.stringify(l));
const nativeLN = () => { try { return window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform() && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications; } catch (e) { return null; } };
const hashId = (s) => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h) % 2000000000; };

export function schedule(s) {
  // s: {id,at,title,body,kind,repeat?:'daily',sound?:index}
  const l = list().filter((x) => x.id !== s.id); l.push(s); l.sort((a, b) => a.at - b.at); save(l);
  const ln = nativeLN(); if (ln) { try { ln.schedule({ notifications: [{ id: hashId(s.id), title: s.title, body: s.body, schedule: { at: new Date(s.at), allowWhileIdle: true } }] }); } catch (e) {} }
}
export function cancel(id) { save(list().filter((x) => x.id !== id)); const ln = nativeLN(); if (ln) { try { ln.cancel({ notifications: [{ id: hashId(id) }] }); } catch (e) {} } }
export function cancelKind(kind) { list().filter((x) => x.kind === kind).forEach((x) => cancel(x.id)); }
export async function permission() { try { if (!('Notification' in window)) return 'unsupported'; if (Notification.permission === 'default') return await Notification.requestPermission(); return Notification.permission; } catch (e) { return 'denied'; } }

export const prayerFlags = () => { try { return JSON.parse(localStorage.getItem(PRAYS) || 'null') || { fajr: true, dhuhr: true, maghrib: true }; } catch (e) { return { fajr: true, dhuhr: true, maghrib: true }; } };
export const setPrayerFlags = (f) => { localStorage.setItem(PRAYS, JSON.stringify(f)); syncPrayers(); };
export const log = () => { try { return JSON.parse(localStorage.getItem(LOG) || '[]'); } catch (e) { return []; } };
export const clearLog = () => localStorage.removeItem(LOG);
const pushLog = (s) => { const l = log(); l.unshift({ t: s.title, b: s.body, at: Date.now() }); localStorage.setItem(LOG, JSON.stringify(l.slice(0, 40))); };

let audio = null;
export function playAdhan(i) { try { if (audio) audio.pause(); const idx = i != null ? i : +(localStorage.getItem('rw_azan_idx') || 3); audio = new Audio('/audio/azan_' + (idx + 1) + '.mp3'); audio.play().catch(() => {}); return audio; } catch (e) { return null; } }
export const stopAdhan = () => { if (audio) { try { audio.pause(); } catch (e) {} audio = null; } };

function toast(s) {
  const d = document.createElement('div'); d.dir = 'rtl';
  d.style.cssText = 'position:fixed;top:12px;left:12px;right:12px;max-width:420px;margin:auto;z-index:99999;background:#0f2a22;color:#fff;border:1px solid #a57e22;border-radius:16px;padding:12px 14px;font:600 14px sans-serif;line-height:1.7;box-shadow:0 8px 30px #0008';
  d.innerHTML = '<b>' + s.title + '</b><div style="font-weight:400;opacity:.9">' + (s.body || '') + '</div>' + (s.kind === 'prayer' ? '<button style="margin-top:6px;padding:4px 12px;border-radius:99px;border:0;background:#a57e22;color:#fff">إيقاف الأذان</button>' : '');
  const b = d.querySelector('button'); if (b) b.onclick = () => { stopAdhan(); d.remove(); };
  document.body.appendChild(d); setTimeout(() => d.remove(), s.kind === 'prayer' ? 60000 : 9000);
}
export function fire(s) {
  pushLog(s);
  try { if ('Notification' in window && Notification.permission === 'granted' && document.hidden) new Notification(s.title, { body: s.body, tag: s.id }); else toast(s); } catch (e) { toast(s); }
  if (s.kind === 'prayer' && !(localStorage.getItem('rw_notif_mute') === '1')) playAdhan(s.sound);
}
function tick() {
  const now = Date.now(), l = list(), due = l.filter((x) => x.at <= now);
  if (!due.length) return;
  let rest = l.filter((x) => x.at > now);
  due.forEach((x) => { if (now - x.at < 10 * 60000) fire(x); if (x.repeat === 'daily') { let a = x.at; while (a <= now) a += 86400000; rest.push({ ...x, at: a }); } });
  rest.sort((a, b) => a.at - b.at); save(rest);
}
/** صلوات اليومين القادمين بحسب الخيارات */
export function syncPrayers() {
  cancelKind('prayer'); const fl = prayerFlags(), now = Date.now(), sound = +(localStorage.getItem('rw_azan_idx') || 3);
  for (let d = 0; d < 3; d++) { const day = new Date(); day.setDate(day.getDate() + d); const t = prayerTimes(day);
    ['fajr', 'dhuhr', 'maghrib'].forEach((k) => { if (!fl[k] || !t[k] || t[k].getTime() <= now) return; schedule({ id: 'prayer-' + d + '-' + k, at: t[k].getTime(), kind: 'prayer', title: 'حان الآن موعد أذان ' + (SHIA_NAME[k] || PRAYER_AR[k]), body: 'الصلاة خير من النوم'.slice(0, k === 'fajr' ? 99 : 0) || 'حيّ على الصلاة', sound }); });
  }
}
let started = false;
export function startNotify() { if (started) return; started = true; setInterval(tick, 15000); tick(); if (Object.values(prayerFlags()).some(Boolean)) syncPrayers(); }
