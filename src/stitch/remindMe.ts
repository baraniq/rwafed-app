// @ts-nocheck
/** شاشة الستيتش «ذكّرني»: تذكيرات يومية حقيقية (آية، حديث، مناسبات) تُجدوَل عبر lib/notify بمحتوى حقيقي. */
import { getAyat, getSurahs, arDigits } from '../lib/quran';
import { schedule, cancel, cancelKind, permission } from '../lib/notify';
import { hijriNum } from '../lib/hijri';
import { settings } from '../lib/store';
const CFG = 'rw_remind_cfg';
const get = () => { try { return JSON.parse(localStorage.getItem(CFG) || '{}'); } catch (e) { return {}; } };
const J = (u) => fetch(u).then((r) => r.json()).catch(() => null);

export function runRemindMe() {
  const $ = (id) => document.getElementById(id), q = (l) => document.querySelector('[aria-label="' + l + '"]');
  const cfg = Object.assign({ ayahMode: 0, hSrc: 0, hMode: 1, occ: 0, aT: '06:30', hT: '07:30', cT: '20:00', aOn: true, hOn: true, cOn: true }, get());
  const setGroup = (g, i) => g.querySelectorAll('button').forEach((b, k) => { const s = k === i; b.setAttribute('aria-pressed', String(s)); b.classList.toggle('bg-dark-primary', s); b.classList.toggle('text-dark-on-primary', s); b.classList.toggle('border-dark-primary', s); b.classList.toggle('bg-dark-surface-container', !s); b.classList.toggle('text-dark-on-surface', !s); b.classList.toggle('border-dark-outline-variant', !s); });
  const grp = { ayah: q('طريقة اختيار الآية'), src: q('مصدر الحديث'), mode: q('طريقة اختيار الحديث'), occ: q('توقيت تذكير المناسبات') };
  const tin = { a: $('ayah-time'), h: $('hadith-time'), c: $('calendar-time') };
  const pr = (el) => { const p = el && el.nextElementSibling; if (p && el.value) p.textContent = +el.value.split(':')[0] < 12 ? 'صباحاً' : 'مساءً'; };
  tin.a.value = cfg.aT; tin.h.value = cfg.hT; tin.c.value = cfg.cT; Object.values(tin).forEach(pr); Object.values(tin).forEach((e) => e.addEventListener('change', () => pr(e)));
  let AY = null, SU = null, NJ = null, JM = null;
  const rnd = (a) => a[Math.floor(Math.random() * a.length)];
  async function ayahPick() { if (!AY) { AY = await getAyat(); SU = await getSurahs(); } const a = cfg.ayahMode === 0 ? AY[(+(localStorage.getItem('rw_remind_wird') || 0)) % AY.length] : rnd(AY); return { ref: 'سورة ' + SU[a[0] - 1][1] + ' · ' + arDigits(a[1]), text: a[5] }; }
  async function hadithPick() {
    if (cfg.hSrc === 0) { NJ = NJ || await J('/data/nahj/nahj.json'); const L = [...(NJ.hk || []).map((x) => ({ n: 'الحكمة ' + arDigits(x.n), t: (x.p || []).join(' ') })), ...(NJ.ku || []).map((x) => ({ n: 'الكتاب ' + arDigits(x.n), t: (x.p || []).join(' ') }))].filter((x) => x.t.length > 20 && x.t.length < 420); const x = cfg.hMode === 0 ? L[(+(localStorage.getItem('rw_remind_h') || 0)) % L.length] : rnd(L); return { source: 'نهج البلاغة · ' + x.n, text: x.t }; }
    JM = JM || await J('/data/jamea/v' + (1 + Math.floor(Math.random() * 3)) + '.json'); const L = ((JM && JM.b) || []).filter((x) => x.i && x.i.length > 40 && x.i.length < 500); const x = rnd(L) || { t: '', i: '' }; return { source: 'جامع أحاديث الشيعة · ' + (x.t || '').slice(0, 60), text: x.i };
  }
  async function previews() {
    const a = await ayahPick(); $('ayah-preview-ref').textContent = a.ref; $('ayah-preview-text').textContent = a.text;
    const h = await hadithPick(); $('hadith-preview-source').textContent = h.source; $('hadith-preview-text').textContent = h.text; return { a, h };
  }
  const wire = (g, key, cb) => g && g.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', () => { cfg[key] = i; setGroup(g, i); cb && cb(); }));
  setGroup(grp.ayah, cfg.ayahMode); setGroup(grp.src, cfg.hSrc); setGroup(grp.mode, cfg.hMode); setGroup(grp.occ, cfg.occ);
  wire(grp.ayah, 'ayahMode', previews); wire(grp.src, 'hSrc', previews); wire(grp.mode, 'hMode', previews);
  const oT = $('occasion-preview-title'), oX = $('occasion-preview-text');
  async function occList() {
    const O = (await J('/data/calendar/occasions_ar.json')) || {}, off = settings.get().hijriOffset, out = [];
    for (let d = 1; d <= 30; d++) { const day = new Date(); day.setDate(day.getDate() + d); const h = hijriNum(day, off), k = String(h.m).padStart(2, '0') + '-' + String(h.d).padStart(2, '0'); if (O[k]) out.push({ day, text: O[k] }); }
    return out;
  }
  const occPrev = async () => { const l = await occList(); oT.textContent = cfg.occ === 0 ? 'تذكير عشية اليوم المحدد' : 'تذكير في ليلة المناسبة'; oX.textContent = l.length ? (cfg.occ === 0 ? 'غداً: ' : 'الليلة: ') + l[0].text.slice(0, 160) : 'لا مناسبات في الثلاثين يوماً القادمة'; };
  wire(grp.occ, 'occ', occPrev); occPrev();
  // متابعة الصلاة (تجريبية في الستيتش): تُسجَّل في حاسبة القضاء كعدّاد
  const yes = $('prayer-yes-btn'), no = $('prayer-no-btn'), st = $('prayer-followup-status'), bd = $('qada-count-badge');
  let qada = +(localStorage.getItem('rw_qada_added') || 0); if (bd) bd.textContent = 'القضاء: ' + arDigits(qada);
  if (yes && no) { yes.addEventListener('click', () => { st.textContent = 'تقبّل الله طاعاتكم · سُجّل أداء الصلاة'; }); no.addEventListener('click', () => { qada++; localStorage.setItem('rw_qada_added', String(qada)); st.textContent = 'أُضيفت صلاة إلى عدّاد القضاء'; bd.textContent = 'القضاء: ' + arDigits(qada); }); }
  const timing = q('وقت إرسال إشعار متابعة الصلاة'); if (timing) timing.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', () => setGroup(timing, i)));
  previews();
  const sv = $('save-reminders-btn'), lab = $('save-reminders-label');
  sv.addEventListener('click', async () => {
    cfg.aT = tin.a.value; cfg.hT = tin.h.value; cfg.cT = tin.c.value; localStorage.setItem(CFG, JSON.stringify(cfg)); await permission();
    const at = (t, add = 0) => { const [h, m] = t.split(':').map(Number); const d = new Date(); d.setDate(d.getDate() + add); d.setHours(h, m, 0, 0); if (d.getTime() <= Date.now() && !add) d.setDate(d.getDate() + 1); return d.getTime(); };
    const p = await previews();
    cancelKind('remind');
    schedule({ id: 'remind-ayah', kind: 'remind', repeat: 'daily', at: at(cfg.aT), title: 'آية اليوم — ' + p.a.ref, body: p.a.text });
    schedule({ id: 'remind-hadith', kind: 'remind', repeat: 'daily', at: at(cfg.hT), title: 'حديث اليوم', body: p.h.source + '\n' + p.h.text });
    if (cfg.ayahMode === 0) localStorage.setItem('rw_remind_wird', String(+(localStorage.getItem('rw_remind_wird') || 0) + 1));
    for (const o of await occList()) { const d = new Date(o.day); d.setDate(d.getDate() - 1); const [h, m] = cfg.cT.split(':').map(Number); d.setHours(h, m, 0, 0); if (d.getTime() > Date.now()) schedule({ id: 'remind-occ-' + o.day.toDateString(), kind: 'remind', at: d.getTime(), title: cfg.occ === 0 ? 'غداً: مناسبة' : 'الليلة: ليلة مناسبة', body: o.text.slice(0, 200) }); }
    lab.textContent = 'تم حفظ وجدولة التذكيرات'; setTimeout(() => { lab.textContent = 'حفظ إعدادات التذكير'; }, 2200);
  });
  return () => {};
}
