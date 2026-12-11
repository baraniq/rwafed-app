// @ts-nocheck
/**
 * بطاقات خيارات لمس الآية (تصاميم ستيتش «بطاقة …»): كل خيار بطاقته المنفصلة فوق المصحف، بنفس HTML التصميم،
 * وتُملأ ببيانات الآية المحددة الحقيقية وتُربط بوظائفها.
 */
import { CARDS } from './ayahCardsHtml';
import { getAyat, getSurahs, arDigits } from '../lib/quran';
import { schedule } from '../lib/notify';
import { prayerTimes } from '../lib/prayer';
const J = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch (e) { return d; } };
const S = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const nrm = (t) => String(t).replace(/[ً-ٰٟۖ-ۭـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
const jf = (u) => fetch(u).then((r) => (r.ok ? r.json() : null)).catch(() => null);
let AYAT = null, SUR = null;
const load = async () => { if (!AYAT) { AYAT = await getAyat(); SUR = await getSurahs(); } };
export const COLOR_STORE = 'rw_ayah_col';
export function colorOf(hex, a) { const n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; }
export function applyColors() { const m = J(COLOR_STORE, {}); document.querySelectorAll('.ayah-item[data-ayah-id]').forEach((e) => { const v = m[e.getAttribute('data-ayah-id')]; e.style.backgroundColor = v ? colorOf(v.c || v, 0.35) : ''; }); }
export function applyBookmarks() { const m = J('rw_ayah_bm', {}); document.querySelectorAll('.ayah-item[data-ayah-id]').forEach((e) => { e.style.borderBottom = m[e.getAttribute('data-ayah-id')] ? '2px solid #a57e22' : ''; }); }

let ov = null;
if (typeof window !== 'undefined') window.addEventListener('hashchange', () => closeCard());
export function closeCard() { if (ov) { ov.remove(); ov = null; } }
function toast(el, t) { let n = el.querySelector('[data-toast]'); if (!n) { n = document.createElement('div'); n.setAttribute('data-toast', '1'); n.className = 'font-label text-label-sm text-light-primary text-center'; el.appendChild(n); } n.textContent = t; }

export async function openCard(kind, c) {
  await load(); closeCard();
  const html = CARDS[kind]; if (!html) return false;
  ov = document.createElement('div'); ov.id = 'ayah-card-overlay'; ov.style.cssText = 'position:fixed;inset:0;z-index:80;background:rgba(0,0,0,.62);display:flex;align-items:center;justify-content:center;padding:14px;overflow-y:auto';
  ov.innerHTML = html; const el = ov.firstElementChild; el.style.maxHeight = '88vh'; el.style.overflowY = 'auto';
  ov.addEventListener('click', (e) => { if (e.target === ov) closeCard(); });
  const cl = el.querySelector('[data-close]'); if (cl) cl.addEventListener('click', closeCard);
  document.body.appendChild(ov);
  const [s, a] = c.ayahId.split('-').map(Number), me = AYAT.find((x) => x[0] === s && x[1] === a); if (!me) return true;
  const sn = SUR[s - 1][1], lab = sn + ' ' + arDigits(a);
  const pv = el.querySelector('p.font-quran'); if (pv) { pv.textContent = me[5]; if (pv.nextElementSibling) pv.nextElementSibling.textContent = lab; }
  el.querySelectorAll('span').forEach((sp) => { if (!sp.children.length && /^سورة الفجر • آية/.test(sp.textContent.trim())) sp.textContent = 'سورة ' + sn + ' • آية ' + arDigits(a); });
  const ctx = { el, me, s, a, sn, lab, c, toast: (t) => toast(el, t) };
  const fn = INIT[kind]; if (fn) { try { await fn(ctx); } catch (e) { console.error(kind, e); } }
  return true;
}
// ===== أدوات مشتركة =====
function pick(btns, i) { const on = btns[0].dataset.on || btns[0].className, off = btns[1] ? (btns[1].dataset.off || btns[1].className) : ''; btns.forEach((b, k) => { b.dataset.on = on; b.dataset.off = off; b.className = k === i ? on : off; }); }
const page = (c, p) => { closeCard(); c.nav(p); };
const shareText = (ctx) => ctx.me[5] + ' (' + ctx.lab + ')';
const btnByText = (el, t) => [...el.querySelectorAll('button')].find((b) => b.textContent.trim() === t);
const btnHas = (el, t) => [...el.querySelectorAll('button')].find((b) => b.textContent.includes(t));
async function tafsirOf(ctx, book) { const j = await jf('/data/tafsir/' + book + '/' + ctx.s + '.json'); if (!j) return ''; const ix = j.ayahs[ctx.a]; return ix == null ? '' : String(j.texts[ix]).replace(/\s+/g, ' '); }

export async function cardPng(text, label) {
  const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1080; const x = cv.getContext('2d'); const g = x.createLinearGradient(0, 0, 1080, 1080); g.addColorStop(0, '#574330'); g.addColorStop(1, '#705A46'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1080); x.strokeStyle = '#a57e22'; x.lineWidth = 6; x.strokeRect(40, 40, 1000, 1000);
  x.direction = 'rtl'; x.textAlign = 'center'; x.fillStyle = '#fff'; let fs = 56; const lines = [];
  const fit = () => { lines.length = 0; x.font = fs + 'px "Noto Naskh Arabic", serif'; let cur = ''; text.split(' ').forEach((w) => { const t = cur ? cur + ' ' + w : w; if (x.measureText(t).width > 880 && cur) { lines.push(cur); cur = w; } else cur = t; }); if (cur) lines.push(cur); };
  fit(); while (lines.length * fs * 1.7 > 760 && fs > 26) { fs -= 4; fit(); }
  const y0 = 540 - (lines.length * fs * 1.7) / 2 + fs; lines.forEach((l, i) => x.fillText(l, 540, y0 + i * fs * 1.7));
  x.fillStyle = '#C2A68E'; x.font = '38px "Noto Naskh Arabic", serif'; x.fillText(label, 540, 975); x.font = '28px sans-serif'; x.fillStyle = '#ffffff99'; x.fillText('روافد', 540, 1020);
  return await new Promise((r) => cv.toBlob(r));
}
async function shareFile(blob, name, ctx) { const f = new File([blob], name, { type: blob.type }); try { if (navigator.canShare && navigator.canShare({ files: [f] })) await navigator.share({ files: [f] }); else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); ctx.toast('نُزّل الملف'); } } catch (e) {} }

const INIT = {
  // تفسير
  async tafsir(ctx) {
    const { el } = ctx, B = [['amthal', 'الأمثل'], ['mizan', 'الميزان'], ['ahl', 'أهل البيت (ع)'], ['noor', 'النور'], ['shubbar', 'شُبّر']];
    const first = btnByText(el, 'الأمثل'), rowEl = first.parentElement, proto = rowEl.children[0], protoOff = rowEl.children[1]; rowEl.innerHTML = '';
    const btns = B.map(([, n], i) => { const b = (i === 0 ? proto : protoOff).cloneNode(true); b.textContent = n; rowEl.appendChild(b); return b; });
    const srcEl = [...el.querySelectorAll('span')].find((x) => x.textContent.includes('•') && x.textContent.includes('الأمثل')), bodyP = srcEl.nextElementSibling; let cur = '';
    const show = async (i) => { pick(btns, i); bodyP.textContent = 'جارٍ التحميل…'; srcEl.textContent = B[i][1]; cur = await tafsirOf(ctx, B[i][0]); bodyP.textContent = cur ? (cur.length > 700 ? cur.slice(0, 700) + ' …' : cur) : 'لا نص لهذه الآية في هذا التفسير'; };
    btns.forEach((b, i) => b.addEventListener('click', () => show(i))); show(0);
    btnByText(el, 'نسخ التفسير').addEventListener('click', () => { try { navigator.clipboard.writeText(cur + '\n— ' + srcEl.textContent + ' (' + ctx.lab + ')'); } catch (e) {} ctx.toast('تم نسخ التفسير'); });
    btnHas(el, 'فتح التفسير').addEventListener('click', () => { closeCard(); location.hash = '#/s/Tafsir?ayah=' + ctx.s + '-' + ctx.a; });
  },
  // نسخ
  async copy(ctx) {
    const { el } = ctx, opts = [...el.querySelectorAll('button')].filter((b) => b.querySelector('div') && b.querySelectorAll('span').length === 3), plain = ctx.me[6] || nrm(ctx.me[5]);
    const texts = [ctx.me[5] + ' ﴿' + arDigits(ctx.a) + '﴾ — سورة ' + ctx.sn, plain + ' (' + ctx.a + ') — سورة ' + ctx.sn, null];
    opts.forEach((b, i) => { const sub = b.querySelectorAll('span')[1]; sub.textContent = i === 0 ? ctx.me[5].slice(0, 30) + ' — سورة ' + ctx.sn : i === 1 ? plain.slice(0, 30) + ' — سورة ' + ctx.sn : 'يتضمن اسم السورة والرقم والمصدر'; });
    let sel = 0; const icons = ['content_copy', 'content_copy', 'menu_book'], mark = () => opts.forEach((b, i) => { b.lastElementChild.textContent = i === sel ? 'check_circle' : icons[i]; });
    mark(); opts.forEach((b, i) => b.addEventListener('click', () => { sel = i; mark(); }));
    btnByText(el, 'نسخ إلى الحافظة').addEventListener('click', async () => { let t = texts[sel]; if (t == null) { const m = await tafsirOf(ctx, 'mizan'); t = ctx.me[5] + ' ﴿' + arDigits(ctx.a) + '﴾ — سورة ' + ctx.sn + '\n\nخلاصة التفسير (الميزان): ' + (m ? m.slice(0, 420) + ' …' : 'غير متوفرة'); } try { await navigator.clipboard.writeText(t); ctx.toast('تم النسخ إلى الحافظة'); } catch (e) { ctx.toast('تعذّر النسخ'); } });
  },
  // علامة
  async mark(ctx) {
    const { el } = ctx, K = ['ختمة', 'حفظ', 'توقف'], btns = [...el.querySelectorAll('button')].filter((b) => !b.hasAttribute('data-close') && b.querySelector('.material-symbols-outlined') && b.querySelectorAll('span').length >= 3);
    const cur = J('rw_ayah_bm', {})[ctx.c.ayahId]; let sel = Math.max(0, K.indexOf(cur && cur.k)); const state = btns.map((b) => b.lastElementChild);
    const sc = btns[0].className, oc = btns[1].className, sCol = state[0].className, oCol = state[1].className;
    const paint = () => btns.forEach((b, i) => { b.className = i === sel ? sc : oc; state[i].className = i === sel ? sCol : oCol; state[i].textContent = i === sel ? 'محددة' : 'إضافة'; });
    paint(); btns.forEach((b, i) => b.addEventListener('click', () => { sel = i; paint(); }));
    const save = btnByText(el, 'حفظ العلامة');
    save.addEventListener('click', () => { const m = J('rw_ayah_bm', {}); m[ctx.c.ayahId] = { k: K[sel], at: Date.now() }; S('rw_ayah_bm', m); if (K[sel] === 'ختمة') localStorage.setItem('rw_khatma_mark', ctx.c.ayahId); applyBookmarks(); ctx.toast('تم حفظ العلامة'); setTimeout(closeCard, 700); });
    if (cur) { const rm = document.createElement('button'); rm.type = 'button'; rm.className = oc + ' justify-center'; rm.textContent = 'إزالة العلامة'; save.after(rm); rm.addEventListener('click', () => { const m = J('rw_ayah_bm', {}); delete m[ctx.c.ayahId]; S('rw_ayah_bm', m); applyBookmarks(); ctx.toast('أُزيلت العلامة'); setTimeout(closeCard, 600); }); }
  },
  // مقطع
  async clip(ctx) {
    const { el } = ctx, boxes = [...el.querySelectorAll('span')].filter((x) => x.textContent.includes('•')), surAy = AYAT.filter((x) => x[0] === ctx.s); let to = Math.min(ctx.a + 4, surAy.length);
    const rng = () => surAy.filter((x) => x[1] >= ctx.a && x[1] <= to);
    const draw = () => { boxes[0].textContent = ctx.sn + ' • ' + arDigits(ctx.a); boxes[1].textContent = ctx.sn + ' • ' + arDigits(to); const pv = el.querySelector('p.font-quran'); pv.textContent = rng().map((x) => x[5]).join(' '); pv.nextElementSibling.textContent = ctx.sn + ' ' + arDigits(ctx.a) + '-' + arDigits(to); };
    boxes[1].parentElement.style.cursor = 'pointer'; boxes[1].parentElement.addEventListener('click', () => { const r = prompt('رقم آية النهاية (من ' + ctx.a + ' إلى ' + surAy.length + ')', String(to)); const v = parseInt(String(r || '').replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)), 10); if (v >= ctx.a && v <= surAy.length) { to = v; draw(); } });
    draw(); const bs = [...el.querySelectorAll('button')].filter((b) => /MP3|بطاقة صورة/.test(b.textContent)); let mode = 0; pick(bs, 0); bs.forEach((b, i) => b.addEventListener('click', () => { mode = i; pick(bs, i); }));
    el.querySelector('#copy-clip-btn').addEventListener('click', () => { try { navigator.clipboard.writeText(rng().map((x) => x[5]).join(' ') + ' — سورة ' + ctx.sn + ' (' + ctx.a + '-' + to + ')'); } catch (e) {} const l = el.querySelector('#copy-clip-label'); l.textContent = 'تم نسخ المقطع'; setTimeout(() => { l.textContent = 'نسخ المقطع'; }, 1800); });
    btnByText(el, 'إنشاء المقطع').addEventListener('click', async () => {
      if (mode === 0) { ctx.toast('جارٍ تجهيز المقطع الصوتي…'); const dir = localStorage.getItem('rw_reciter') || 'Karim_Mansoori_40kbps', parts = []; try { for (const x of rng()) { const r = await fetch('https://everyayah.com/data/' + dir + '/' + String(x[0]).padStart(3, '0') + String(x[1]).padStart(3, '0') + '.mp3'); parts.push(await r.arrayBuffer()); } await shareFile(new Blob(parts, { type: 'audio/mpeg' }), ctx.sn + '.mp3', ctx); ctx.toast('تم إنشاء المقطع'); } catch (e) { ctx.toast('تعذّر إنشاء المقطع (يلزم إنترنت)'); } }
      else { await shareFile(await cardPng(rng().map((x) => x[5]).join(' '), ctx.sn + ' ' + arDigits(ctx.a) + '-' + arDigits(to)), 'clip.png', ctx); ctx.toast('تم إنشاء البطاقة'); }
    });
  },
  // تلوين
  async color(ctx) {
    const { el } = ctx, sw = [...el.querySelectorAll('button[aria-label]')].filter((b) => b.getAttribute('aria-label') !== 'إزالة اللون' && !b.hasAttribute('data-close') && b.style.backgroundColor), rm = el.querySelector('button[aria-label="إزالة اللون"]');
    const checkHtml = sw[0].querySelector('span').outerHTML, strong = ['#B8860B', '#705A46', '#2563EB', '#DB2777'], cur = J(COLOR_STORE, {})[ctx.c.ayahId];
    let sel = cur ? Math.max(0, strong.indexOf(cur.c)) : 0, none = !cur;
    const paint = () => sw.forEach((b, i) => { const ch = b.querySelector('span'); if (ch) ch.remove(); if (i === sel && !none) b.insertAdjacentHTML('beforeend', checkHtml); });
    paint(); sw.forEach((b, i) => b.addEventListener('click', () => { sel = i; none = false; paint(); })); rm.addEventListener('click', () => { none = true; paint(); });
    const tg = [...el.querySelectorAll('span')].find((x) => x.textContent.includes('تأمل')), st = tg.nextElementSibling; let tag = !!(cur && cur.tag); const tp = () => { st.textContent = tag ? 'مفعّل' : 'متوقف'; }; tp(); tg.parentElement.style.cursor = 'pointer'; tg.parentElement.addEventListener('click', () => { tag = !tag; tp(); });
    btnByText(el, 'تطبيق التلوين').addEventListener('click', () => { const m = J(COLOR_STORE, {}); none ? delete m[ctx.c.ayahId] : (m[ctx.c.ayahId] = { c: strong[sel], tag }); S(COLOR_STORE, m); applyColors(); ctx.toast(none ? 'أُزيل التلوين' : 'تم تطبيق التلوين'); setTimeout(closeCard, 600); });
  },
  // بحث عن كلمة
  async word(ctx) {
    const { el } = ctx, wb = [...el.querySelectorAll('button')].filter((b) => !b.hasAttribute('data-close')), row = wb[0].parentElement, proto = wb[0], off = wb[1] || wb[0];
    const words = [...new Set(ctx.me[5].replace(/﴿[^﴾]*﴾/g, '').split(/\s+/).filter((w) => nrm(w).length > 1))].slice(0, 12); row.innerHTML = '';
    const btns = words.map((w, i) => { const b = (i === 0 ? proto : off).cloneNode(true); b.textContent = w; row.appendChild(b); return b; });
    const res = [...el.querySelectorAll('span')].filter((x) => x.textContent.includes('سورة') && x.textContent.includes('آية')), first = res[0].parentElement, listBox = first.parentElement, tpl = first.cloneNode(true); listBox.innerHTML = '';
    const run = (w) => { const n = nrm(w), hits = AYAT.filter((x) => nrm(x[6] || x[5]).includes(n) && !(x[0] === ctx.s && x[1] === ctx.a)); listBox.innerHTML = ''; const cnt = document.createElement('div'); cnt.className = 'font-label text-label-sm text-light-primary'; cnt.textContent = arDigits(hits.length) + ' موضعاً' + (hits.length > 30 ? ' (أول ٣٠)' : ''); listBox.appendChild(cnt);
      hits.slice(0, 30).forEach((x) => { const r = tpl.cloneNode(true), sp = r.querySelectorAll('span'), p = r.querySelector('p'); sp[0].textContent = 'سورة ' + SUR[x[0] - 1][1] + ' • آية ' + arDigits(x[1]); (p || sp[sp.length - 1]).textContent = x[5]; r.style.cursor = 'pointer'; r.addEventListener('click', () => page(ctx.c, x[2])); listBox.appendChild(r); }); };
    btns.forEach((b, i) => b.addEventListener('click', () => { pick(btns, i); run(words[i]); })); pick(btns, 0); run(words[0]);
  },
  // شبيهه
  async similar(ctx) {
    const { el } = ctx, w = nrm(ctx.me[6] || ctx.me[5]).split(/\s+/).filter(Boolean), res = [];
    AYAT.forEach((o) => { if (o === ctx.me) return; const v = nrm(o[6] || o[5]).split(/\s+/).filter(Boolean); let best = 0; for (let i = 0; i < w.length; i++) for (let j = 0; j < v.length; j++) { let k = 0; while (i + k < w.length && j + k < v.length && w[i + k] === v[j + k]) k++; if (k > best) best = k; } if ((best >= 3 && best >= Math.min(4, w.length)) || (w.length <= 3 && best === w.length)) res.push({ o, best }); });
    res.sort((x, y) => y.best - x.best);
    const items = [...el.querySelectorAll('span')].filter((x) => x.textContent.includes('سورة') && x.textContent.includes('آية')), card = items[0].parentElement.parentElement, listRoot = card.parentElement, tpl = card.cloneNode(true), btn = btnHas(el, 'عرض كل المتشابهات');
    [...listRoot.children].forEach((ch) => { if (ch !== btn && !ch.querySelector('header') && ch.textContent.includes('سورة') && ch !== el.firstElementChild) ch.remove(); }); let all = false;
    const draw = () => { listRoot.querySelectorAll('[data-sim]').forEach((x) => x.remove()); res.slice(0, all ? 30 : 4).forEach(({ o, best }) => { const r = tpl.cloneNode(true); r.dataset.sim = '1'; const sp = r.querySelectorAll('span'), p = r.querySelector('p'); sp[0].textContent = 'سورة ' + SUR[o[0] - 1][1] + ' • آية ' + arDigits(o[1]); if (sp[1] && p) sp[1].textContent = 'عبارة مشتركة: ' + arDigits(best) + ' كلمات'; if (p) p.textContent = o[5]; else sp[sp.length - 1].textContent = o[5]; r.style.cursor = 'pointer'; r.addEventListener('click', () => page(ctx.c, o[2])); btn.before(r); }); btn.textContent = all ? 'عرض الأقل' : 'عرض كل المتشابهات (' + arDigits(res.length) + ')'; btn.style.display = res.length > 4 ? '' : 'none'; };
    if (!res.length) { const n = document.createElement('div'); n.className = 'font-body text-body-md text-light-on-surface-variant text-center'; n.textContent = 'لا توجد آيات متشابهة بعبارة مشتركة طويلة'; btn.before(n); btn.style.display = 'none'; return; }
    btn.addEventListener('click', () => { all = !all; draw(); }); draw();
  },
  // إعراب
  async irab(ctx) {
    const { el } = ctx, j = await jf('/data/irab/detailed/' + ctx.s + '.json'), L = (j && j[ctx.a]) || [];
    const t0 = [...el.querySelectorAll('span')].find((x) => x.textContent.trim() === 'وَ'), item = t0.parentElement, root = item.parentElement, tpl = item.cloneNode(true);
    [...root.children].filter((c) => c.textContent.trim() && !c.querySelector('p.font-quran') && c.tagName !== 'BUTTON').forEach((c) => c.remove());
    if (!L.length) { root.insertAdjacentHTML('beforeend', '<div class="font-body text-body-md text-light-on-surface-variant text-center">لا توجد بيانات إعراب لهذه الآية</div>'); return; }
    L.forEach(([w, p]) => { const r = tpl.cloneNode(true), sp = r.querySelectorAll('span'), pp = r.querySelector('p'); sp[0].textContent = w; (pp || sp[1]).textContent = p; root.appendChild(r); });
    root.insertAdjacentHTML('beforeend', '<div class="font-label text-label-sm text-light-secondary text-center">إعراب القرآن الكريم — الكرباسي</div>');
  },
  // تجويد
  async tajweed(ctx) {
    const { el } = ctx, tjOf = ctx.c.tjOf, html = tjOf ? tjOf(ctx.c.ayahId) : '', box = document.createElement('div'); box.innerHTML = html; const seen = {};
    box.querySelectorAll('.tj').forEach((sp) => { const r = sp.getAttribute('data-tajweed'); if (r) (seen[r] = seen[r] || []).push(sp.textContent.trim()); });
    const rules = [...el.querySelectorAll('[role="button"][data-rule]')]; if (!rules.length) return; const root = rules[0].parentElement, cls = rules[0].className; rules.forEach((r) => r.remove());
    const names = { lazim: 'مد لازم (٦ حركات)', wajib: 'مد واجب متصل (٤–٥ حركات)', jaiz: 'مد جائز / عارض للسكون', tabii: 'مد طبيعي (حركتان)', ghunna: 'غنة وإخفاء (حركتان)', idgham: 'إدغام وما لا يُلفظ', silent: 'حرف لا يُلفظ', tafkhim: 'تفخيم', qalqala: 'قلقلة' };
    const desc = { lazim: 'يمد ست حركات لزوماً لاجتماع السكون الأصلي بعد حرف المد.', wajib: 'يمد أربع أو خمس حركات لوقوع الهمزة بعد حرف المد في كلمة واحدة.', jaiz: 'يجوز مده حركتين أو أربعاً أو ستاً عند الوقف أو الانفصال.', tabii: 'يمد بمقدار حركتين فقط دون همز أو سكون بعده.', ghunna: 'نطق النون الساكنة أو التنوين أو الميم المشددة بغنة بمقدار حركتين.', idgham: 'إدخال النون الساكنة أو التنوين في اللام أو الراء إدغاماً كاملاً.', silent: 'همزة الوصل أو الألف الفارقة وما لا يُنطق به في الدرج.', tafkhim: 'تغليظ صوت الحرف عند النطق به كحروف الاستعلاء والراء المفخمة.', qalqala: 'اضطراب المخرج عند النطق بأحد حروف (قطب جد) الساكنة.' };
    const colors = { lazim: '#B91C1C', wajib: '#DC2626', jaiz: '#EA580C', tabii: '#854D0E', ghunna: '#705A46', idgham: '#475569', silent: '#475569', tafkhim: '#1D4ED8', qalqala: '#0369A1' };
    [...el.querySelectorAll('*')].filter((h) => h.children.length === 0 && h.textContent.includes('دروس التجويد')).forEach((h) => { h.textContent = 'دروس التجويد — سورة ' + ctx.sn + ' • آية ' + arDigits(ctx.a); });
    const keys = Object.keys(seen); if (!keys.length) { root.insertAdjacentHTML('beforeend', '<div class="font-body text-body-md text-light-on-surface-variant text-center">لا أحكام تجويد مسجلة لهذه الآية</div>'); return; }
    keys.forEach((k) => {
      const col = colors[k] || '#475569', words = [...new Set(seen[k])].slice(0, 3).join(' '), r = document.createElement('div');
      r.setAttribute('role', 'button'); r.setAttribute('tabindex', '0'); r.setAttribute('data-rule', k); r.className = cls;
      r.innerHTML = '<div class="flex items-center justify-between gap-gutter-xs"><div class="flex items-center gap-gutter-xs"><span style="background-color:' + col + '" class="w-3 h-3 rounded-full shrink-0"></span><span style="color:' + col + '" class="font-title text-title-md">' + esc(names[k] || k) + '</span></div></div>' +
        '<div class="flex items-center justify-between gap-gutter-xs mt-1"><span style="color:' + col + '" class="font-quran text-quran-md">' + esc(words) + '</span><button type="button" data-listen="' + esc(words) + '" aria-label="استماع" class="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-light-surface-container border border-light-outline-variant font-label text-label-sm"><span class="material-symbols-outlined text-body-md" aria-hidden="true">volume_up</span><span>استماع</span></button></div>' +
        '<p class="font-body text-body-md text-light-on-surface-variant mt-1">' + esc(desc[k] || '') + '</p>';
      const lb = r.querySelector('button[data-listen]'); lb.addEventListener('click', (e) => { e.stopPropagation(); ctx.c.startAudio(); });
      root.appendChild(r);
    });
    const ay = el.querySelector('p.font-quran'); if (ay && html) ay.innerHTML = html;
  },
  // ملاحظة
  async note(ctx) {
    const { el } = ctx, ta = el.querySelector('textarea'); ta.value = (J('rw_ayah_notes', {})[ctx.c.ayahId] || [])[0] || '';
    btnByText(el, 'حفظ الملاحظة').addEventListener('click', () => { const v = ta.value.trim(), x = J('rw_ayah_notes', {}); if (v) x[ctx.c.ayahId] = [v]; else delete x[ctx.c.ayahId]; S('rw_ayah_notes', x); ctx.toast(v ? 'تم حفظ الملاحظة' : 'حُذفت الملاحظة'); setTimeout(closeCard, 600); });
  },
  // تكرار
  async repeat(ctx) {
    const { el } = ctx, bs = [...el.querySelectorAll('button')].filter((b) => /×|مستمر/.test(b.textContent)), N = [3, 5, 10, -1]; let sel = Math.max(0, N.indexOf(ctx.c.getRepeat ? ctx.c.getRepeat() : 3)); pick(bs, sel); bs.forEach((b, i) => b.addEventListener('click', () => { sel = i; pick(bs, i); }));
    const gap = [...el.querySelectorAll('span')].find((x) => x.textContent.includes('ثانية')); let g = 2; const gp = () => { gap.textContent = arDigits(g) + ' ثانية'; }; gp(); gap.parentElement.style.cursor = 'pointer'; gap.parentElement.addEventListener('click', () => { g = g >= 10 ? 0 : g + 1; gp(); });
    btnByText(el, 'بدء التكرار').addEventListener('click', () => { ctx.c.setRepeat(N[sel], g); ctx.c.startAudio(); ctx.toast('بدأ التكرار — ' + (N[sel] < 0 ? 'مستمر' : arDigits(N[sel]) + ' مرات')); setTimeout(closeCard, 700); });
  },
  // مجموعات
  async groups(ctx) {
    const { el } = ctx, labs = [...el.querySelectorAll('label')], root = labs[0].parentElement, tpl = labs[0].cloneNode(true), base = labs.map((l) => (l.querySelector('span') ? l.querySelector('span').textContent.trim() : l.textContent.trim()));
    const draw = () => { root.innerHTML = ''; const m = J('rw_ayah_cols', {}); [...base, ...J('rw_ayah_colnames', [])].forEach((n) => { const l = tpl.cloneNode(true), sp = l.querySelector('span'), cb = l.querySelector('input'); const setT = (k) => { if (sp) sp.textContent = n + ' (' + arDigits(k) + ')'; }; setT((m[n] || []).length); cb.checked = (m[n] || []).includes(ctx.c.ayahId); cb.addEventListener('change', () => { const x = J('rw_ayah_cols', {}); x[n] = x[n] || []; const i = x[n].indexOf(ctx.c.ayahId); if (cb.checked) { if (i < 0) x[n].push(ctx.c.ayahId); } else if (i >= 0) x[n].splice(i, 1); S('rw_ayah_cols', x); setT(x[n].length); }); root.appendChild(l); }); };
    draw(); btnHas(el, 'إنشاء مجموعة').addEventListener('click', () => { const n = prompt('اسم المجموعة الجديدة'); if (n && n.trim()) { S('rw_ayah_colnames', [...J('rw_ayah_colnames', []), n.trim()]); draw(); } });
  },
  // مشاركة
  async share(ctx) {
    const { el } = ctx, btns = [...el.querySelectorAll('button')].filter((b) => /مشاركة/.test(b.textContent)); el.querySelectorAll('p.font-quran').forEach((p) => { p.textContent = ctx.me[5]; });
    const cap = [...el.querySelectorAll('span')].find((x) => x.textContent.includes('تطبيق')); if (cap) cap.textContent = 'سورة ' + ctx.sn + ' • ' + arDigits(ctx.a) + ' • روافد';
    btns[0].addEventListener('click', async () => { try { if (navigator.share) await navigator.share({ text: shareText(ctx) }); else { await navigator.clipboard.writeText(shareText(ctx)); ctx.toast('نُسخ النص للمشاركة'); } } catch (e) {} });
    btns[1].addEventListener('click', async () => shareFile(await cardPng(ctx.me[5], 'سورة ' + ctx.sn + ' • ' + arDigits(ctx.a)), 'ayah.png', ctx));
  },
  // تذكير
  async remind(ctx) {
    const { el } = ctx, tv = [...el.querySelectorAll('span')].find((x) => /AM|PM/.test(x.textContent)), rv = tv.parentElement.nextElementSibling.querySelectorAll('span')[1], OPT = ['يومياً بعد الفجر', 'يومياً', 'أسبوعياً (الجمعة)'];
    let ri = 0, hh = 5, mm = 30; const fj = prayerTimes(new Date()).fajr; const afterFajr = () => { if (fj) { hh = fj.getHours(); mm = fj.getMinutes() + 10; if (mm > 59) { hh++; mm -= 60; } } }; afterFajr();
    const f2 = () => String(hh % 12 || 12).padStart(2, '0') + ':' + String(mm).padStart(2, '0') + (hh < 12 ? ' AM' : ' PM'), paint = () => { tv.textContent = f2(); rv.textContent = OPT[ri]; }; paint();
    tv.parentElement.style.cursor = 'pointer'; tv.parentElement.addEventListener('click', () => { const v = prompt('وقت التنبيه (24 ساعة، مثل 05:30)', String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0')), m = v && v.match(/(\d{1,2}):(\d{2})/); if (m) { hh = +m[1]; mm = +m[2]; if (ri === 0) ri = 1; paint(); } });
    rv.parentElement.style.cursor = 'pointer'; rv.parentElement.addEventListener('click', () => { ri = (ri + 1) % 3; if (ri === 0) afterFajr(); paint(); });
    btnHas(el, 'تفعيل التذكير').addEventListener('click', async () => { const d = new Date(); d.setHours(hh, mm, 0, 0); if (ri === 2) { while (d.getDay() !== 5 || d.getTime() <= Date.now()) d.setDate(d.getDate() + 1); } else if (d.getTime() <= Date.now()) d.setDate(d.getDate() + 1); try { if ('Notification' in window && Notification.permission === 'default') await Notification.requestPermission(); } catch (e) {} schedule({ id: 'ayah-' + ctx.c.ayahId, kind: 'ayah', repeat: ri === 2 ? 'weekly' : 'daily', at: d.getTime(), title: 'تذكير بآية — ' + ctx.lab, body: ctx.me[5] }); ctx.toast('فُعّل التذكير: ' + OPT[ri] + ' ' + f2()); });
  },
  // موقع الآية
  async locate(ctx) {
    const { el, me } = ctx, vals = [...el.querySelectorAll('span')].filter((x) => /^[٠-٩]+$/.test(x.textContent.trim())), hizb = Math.ceil((me[4] || 1) / 4);
    [me[2], me[3], hizb].forEach((v, i) => { if (vals[i]) vals[i].textContent = arDigits(v); });
    btnHas(el, 'فتح فهرس').addEventListener('click', () => { closeCard(); location.hash = '#/mushaf/index'; });
  },
  // بحث
  async search(ctx) {
    const { el } = ctx, inp = el.querySelector('input[type="search"]'), chips = [...el.querySelectorAll('button')].filter((b) => /القرآن|التفاسير|الأحاديث/.test(b.textContent) && !b.hasAttribute('data-close'));
    const words = ctx.me[5].replace(/﴿[^﴾]*﴾/g, '').split(/\s+/).filter((w) => nrm(w).length > 2); inp.value = words[0] ? nrm(words[0]) : ''; let scope = 0, cache = null;
    const box = document.createElement('div'); box.className = 'flex flex-col gap-gutter-xs'; chips[0].parentElement.after(box); const NM = ['القرآن', 'التفاسير', 'الأحاديث'];
    const compute = async () => { const q = nrm(inp.value).trim(); if (!q) { cache = [[], [], []]; return; }
      const qur = AYAT.filter((x) => nrm(x[6] || x[5]).includes(q)).map((x) => ({ h: 'سورة ' + SUR[x[0] - 1][1] + ' • آية ' + arDigits(x[1]), t: x[5], p: x[2] })), taf = [];
      for (const [k, n] of [['mizan', 'الميزان'], ['amthal', 'الأمثل'], ['ahl', 'أهل البيت'], ['noor', 'النور'], ['shubbar', 'شُبّر']]) { const j = await jf('/data/tafsir/' + k + '/' + ctx.s + '.json'); if (!j) continue; for (const ay in j.ayahs) { const t = String(j.texts[j.ayahs[ay]] || ''), N = nrm(t), i = N.indexOf(q); if (i >= 0) taf.push({ h: n + ' — ' + ctx.sn + ' ' + arDigits(ay), t: (i > 60 ? '… ' : '') + t.slice(Math.max(0, i - 60), i + 160) + ' …', p: (AYAT.find((x) => x[0] === ctx.s && x[1] === +ay) || [])[2] }); } }
      const had = []; (window.__rwHC || []).forEach((x) => { if (nrm(x.q + ' ' + x.f).includes(q)) had.push({ h: x.v, t: String(x.q).slice(0, 200) }); });
      cache = [qur, taf.slice(0, 40), had.slice(0, 40)]; };
    const draw = () => { chips.forEach((b, i) => { b.textContent = NM[i] + ' (' + arDigits(cache[i].length) + ')'; }); pick(chips, scope); box.innerHTML = '';
      cache[scope].slice(0, 30).forEach((r) => { const d = document.createElement('div'); d.className = 'rounded-md border border-light-outline-variant/60 bg-light-surface-container-low/75 p-gutter-sm flex flex-col gap-0.5'; d.innerHTML = '<span class="font-label text-label-sm text-light-primary">' + esc(r.h) + '</span><span class="font-quran text-body-md text-light-on-surface">' + esc(r.t) + '</span>'; if (r.p) { d.style.cursor = 'pointer'; d.addEventListener('click', () => page(ctx.c, r.p)); } box.appendChild(d); });
      if (!cache[scope].length) box.innerHTML = '<div class="font-body text-body-md text-light-on-surface-variant text-center">لا نتائج</div>'; };
    const run = async () => { box.innerHTML = '<div class="font-body text-body-md text-light-on-surface-variant text-center">جارٍ البحث…</div>'; await compute(); draw(); };
    chips.forEach((b, i) => b.addEventListener('click', () => { scope = i; if (cache) draw(); })); let tm; inp.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(run, 350); }); pick(chips, 0); run();
  },
};
export const KIND = { 'تفسير الآية': 'tafsir', 'نسخ الآية': 'copy', 'إضافة علامة مرجعية': 'mark', 'حفظ مقطع': 'clip', 'تلوين الآية': 'color', 'البحث عن كلمة': 'word', 'الآيات المتشابهة': 'similar', 'إعراب الآية': 'irab', 'دروس التجويد': 'tajweed', 'إضافة ملاحظة': 'note', 'تكرار الآية': 'repeat', 'إضافة إلى مجموعات': 'groups', 'مشاركة الآية': 'share', 'ضبط تذكير': 'remind', 'موقع الآية': 'locate', 'بحث': 'search' };
