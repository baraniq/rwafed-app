// @ts-nocheck
/**
 * سكربت شاشة الستيتش 28 «التقويم الهجري» بقوالب عناصرها نفسها، ومنطقه ومصادره من روافد ك (calendar/index.html):
 * المناسبات من occasions_ar.json، وأعمال الأيام من قسم «أعمال» (safina_amal)، ودخول القمر في العقرب من كرّاس
 * مواقيت الأهلّة (مكتب السيد السيستاني) وما بعده محسوب بمحرّك Meeus، والمناسبات الخاصة بك محفوظة محلياً.
 */
import { getSection } from '../lib/data';
import { hijriNum } from '../lib/hijri';
import { settings } from '../lib/store';

const AR = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const MN = ['محرم الحرام', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان', 'شهر رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'];
const WD = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const GM = ['كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول'];
const SAD = /استشهاد|شهادة|وفاة|مقتل|عاشوراء|الأربعين|حرق|الهجوم|منع الماء|محاصر|سبي|هدم/;
const MMAP = [[/محرم/, 1], [/صفر/, 2], [/ربيع الأول/, 3], [/ربيع الثاني|ربيع الآخر/, 4], [/جمادى الأول/, 5], [/جمادى الثاني|جمادى الآخر/, 6], [/رجب/, 7], [/شعبان/, 8], [/رمضان/, 9], [/شوال/, 10], [/ذي القعدة|ذو القعدة/, 11], [/ذي الحجة|ذو الحجة/, 12]];
const P2 = (n) => String(n).padStart(2, '0');
const ymd = (d) => d.getFullYear() + '-' + P2(d.getMonth() + 1) + '-' + P2(d.getDate());
const ymdDate = (k) => { const p = k.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); };
const ymdAdd = (k, n) => { const p = k.split('-').map(Number); const t = new Date(Date.UTC(p[0], p[1] - 1, p[2] + n)); return t.getUTCFullYear() + '-' + P2(t.getUTCMonth() + 1) + '-' + P2(t.getUTCDate()); };
const hmText = (iso) => { const h = +String(iso).slice(11, 13), m = String(iso).slice(14, 16), h12 = h % 12 || 12; return AR(h12) + ':' + AR(m) + (h < 12 ? ' صباحاً' : ' مساءً'); };
const gdText = (iso) => { const d = ymdDate(String(iso).slice(0, 10)); return AR(d.getDate()) + ' ' + GM[d.getMonth()]; };
const jget = (u) => fetch(u).then((r) => r.json());
const loadAstro = () => new Promise((res) => {
  if (window.Astro) return res(true);
  const s = document.createElement('script'); s.src = '/data/calendar/rw-astro.js'; s.onload = () => res(true); s.onerror = () => res(false); document.head.appendChild(s);
});

export function runHijriCal() {
  let alive = true;
  const T = [], I = [];
  const later = (f, t) => { const id = window.setTimeout(f, t); T.push(id); return id; };
  Promise.all([jget('/data/calendar/occasions_ar.json').catch(() => ({})), jget('/data/calendar/scorpio.json').catch(() => ({ entries: [] })), getSection('amal').catch(() => []), loadAstro()])
    .then(([occ, sc, amal]) => { if (alive) init(occ, sc, amal); });
  return () => { alive = false; T.forEach(clearTimeout); I.forEach(clearInterval); };

  function init(OCC, scJson, AMALLIST) {
    const $ = (id) => document.getElementById(id);
    const q = (s, r = document) => r.querySelector(s);
    if (!$('cal-days-grid')) return;
    const ADJ = () => settings.get().hijriOffset || 0;
    const hij = (d) => hijriNum(d, ADJ());
    const key = (h) => P2(h.m) + '-' + P2(h.d);

    // ===== القمر في العقرب: الكرّاس ثم الحساب بمحرّك Meeus للسنوات بلا كرّاس =====
    const isoIQ = (jd) => new Date(Math.round((jd - 2440587.5) * 864e5 / 6e4) * 6e4 + 108e5).toISOString().slice(0, 16) + ':00+03:00';
    function calcScorp(list) {
      if (!window.Astro) return list;
      const now = Date.now(), J = (ms) => window.Astro.jdFromDate(new Date(ms)), out = list.slice();
      window.Astro.moonInScorpio(J(now - 500 * 864e5), J(now + 900 * 864e5)).forEach((t) => {
        const en = isoIQ(t.enter), ms = Date.parse(en);
        if (list.some((e) => Math.abs(Date.parse(e.enter) - ms) < 864e5)) return;
        out.push({ enter: en, exit: t.exit ? isoIQ(t.exit) : null, enterDate: en.slice(0, 10), exitDate: (t.exit ? isoIQ(t.exit) : en).slice(0, 10), computed: true });
      });
      return out;
    }
    const SCENTRIES = calcScorp(Array.isArray(scJson.entries) ? scJson.entries : []).sort((a, b) => String(a.enter).localeCompare(String(b.enter)));
    const SCMAP = {};
    SCENTRIES.forEach((e) => {
      if (!e || !e.enter) return;
      const e0 = e.enterDate || String(e.enter).slice(0, 10), x0 = e.exitDate || String(e.exit || e.enter).slice(0, 10);
      let k = e0, n = 0; while (k <= x0 && n < 6) { SCMAP[k] = { e, kind: k === e0 ? 'enter' : (k === x0 ? 'exit' : 'in') }; k = ymdAdd(k, 1); n++; }
    });

    // ===== أعمال الأيام والشهر من قسم «أعمال» بالطريقة نفسها =====
    const AMAL = {}, AMALM = {};
    AMALLIST.forEach((e) => {
      const t = String(e.title).trim(), mm = MMAP.find((x) => x[0].test(t)); if (!mm) return;
      const m = mm[1], head = t.split(' - ')[0], nums = (head.match(/\d+/g) || []).map(Number).filter((n) => n >= 1 && n <= 30);
      if (!nums.length) { (AMALM[m] = AMALM[m] || []).push(e); return; }
      nums.forEach((n) => { const k = P2(m) + '-' + P2(n); (AMAL[k] = AMAL[k] || []).push(e); });
    });

    // ===== مناسباتك الخاصة: حقل الستيتش يحفظ العنوان فقط، فتتكرر في اليوم الهجري المحدَّد =====
    const CUSTOM_KEY = 'rw_cal_custom';
    let CUST = []; try { CUST = JSON.parse(localStorage.getItem(CUSTOM_KEY) || '[]') || []; } catch (e) { CUST = []; }
    let CK = {};
    const buildCK = () => { CK = {}; CUST.forEach((c) => { const k = P2(c.m) + '-' + P2(c.d); (CK[k] = CK[k] || []).push(c); }); };
    const saveCust = () => { try { localStorage.setItem(CUSTOM_KEY, JSON.stringify(CUST)); } catch (e) {} buildCK(); };
    buildCK();

    // ===== قوالب الستيتش =====
    const dayCard = q('section[aria-label="مناسبات وأعمال اليوم"] > div:nth-of-type(2)');
    const dayHead = q('section[aria-label="مناسبات وأعمال اليوم"] h2');
    const monthCard = $('rajab-deeds-card');
    const monthHead = monthCard.previousElementSibling;
    const upPanel = $('upcoming-panel');
    const tplOcc = dayCard.children[0].cloneNode(true);
    const tplLink = dayCard.querySelector('a').cloneNode(true);
    const tplUp = upPanel.children[0].cloneNode(true);
    const tplUpSad = upPanel.children[1] ? upPanel.children[1].cloneNode(true) : tplUp;
    const mk = (tpl) => tpl.cloneNode(true);
    const occRow = (text, sad) => { const r = mk(tplOcc); const b = q('span', r), p = q('p', r); p.textContent = text; b.textContent = sad ? 'مناسبة حزينة' : 'مناسبة'; if (sad) { b.className = b.className.replace('bg-light-surface-variant text-light-primary', 'bg-light-error-container text-light-on-error-container'); } return r; };
    const linkRow = (badge, title, id) => { const r = mk(tplLink); r.setAttribute('href', '#/read/amal/' + id); const sp = r.querySelectorAll('span'); sp[0].textContent = badge; sp[1].textContent = title; return r; };
    const plainRow = (badge, text) => { const r = occRow(text, false); q('span', r).textContent = badge; return r; };

    // ===== حالة العرض =====
    let view = null, sel = new Date();
    function monthStart(d0) { const d = new Date(d0); for (let i = 0; i < 31; i++) { if (hij(d).d === 1) return d; d.setDate(d.getDate() - 1); } return d; }
    view = monthStart(new Date());
    const dotClass = (k) => (k === 'sad' ? 'bg-light-error' : k === 'deeds' ? 'bg-light-primary' : 'bg-light-secondary');

    function renderCalendar() {
      const s = view, h1 = hij(s);
      $('cal-month-title').textContent = MN[h1.m - 1] + ' ' + AR(h1.y) + ' هـ';
      const last = new Date(s); last.setDate(last.getDate() + 29);
      $('cal-greg-subtitle').textContent = GM[s.getMonth()] + (last.getMonth() !== s.getMonth() ? ' – ' + GM[last.getMonth()] : '') + ' ' + AR(last.getFullYear());
      const cells = [];
      for (let e = 0; e < s.getDay(); e++) cells.push('<div aria-hidden="true"></div>');
      const d = new Date(s);
      for (let i = 0; i < 31; i++) {
        const h = hij(d); if (i > 0 && h.d === 1) break;
        const k = key(h), o = OCC[k], a = AMAL[k], cu = CK[k], scn = SCMAP[ymd(d)];
        const isSel = d.toDateString() === sel.toDateString(), isFri = d.getDay() === 5, isSc = !!scn;
        const cellBg = isSel ? 'bg-light-primary text-light-on-primary border-light-primary' : isSc ? 'bg-light-secondary-container/25 border-accent/60 hover:bg-light-secondary-container/40' : 'bg-light-surface-container-low border-light-outline-variant/60 hover:bg-light-surface-container';
        const hijriColor = isSel ? 'text-light-on-primary' : isFri ? 'text-light-primary' : 'text-light-on-surface';
        const gregColor = isSel ? 'text-light-on-primary/80' : 'text-light-on-surface-variant';
        const kinds = []; if (o) kinds.push(SAD.test(o) ? 'sad' : 'occasion'); if (cu) kinds.push('occasion'); if (a) kinds.push('deeds');
        const dots = kinds.length ? '<span class="absolute top-1 left-1 flex items-center gap-0.5">' + kinds.map((x) => '<span class="w-1.5 h-1.5 rounded-full ' + (isSel && x === 'occasion' ? 'bg-light-secondary-container' : dotClass(x)) + '"></span>').join('') + '</span>' : '';
        cells.push('<button type="button" data-cal-day="' + d.getTime() + '" class="relative rounded-md border py-1.5 px-0.5 flex flex-col items-center justify-center transition-colors duration-state-change ' + cellBg + '">' + dots +
          '<span class="font-title text-title-md leading-tight tabular-nums ' + hijriColor + '">' + AR(h.d) + '</span><span class="font-label text-label-sm leading-none tabular-nums ' + gregColor + '">' + AR(d.getDate()) + '</span></button>');
        d.setDate(d.getDate() + 1);
      }
      $('cal-days-grid').innerHTML = cells.join('');
      $('cal-days-grid').querySelectorAll('[data-cal-day]').forEach((b) => b.addEventListener('click', () => { sel = new Date(+b.getAttribute('data-cal-day')); renderCalendar(); }));
      showDay();
    }

    function showDay() {
      const h = hij(sel), k = key(h), o = OCC[k], a = AMAL[k] || [], cu = CK[k] || [], scn = SCMAP[ymd(sel)], gen = AMALM[h.m] || [];
      const title = WD[sel.getDay()] + ' ' + AR(h.d) + ' ' + MN[h.m - 1] + ' • ' + AR(sel.getDate()) + ' ' + GM[sel.getMonth()];
      dayHead.textContent = title; q('header span.font-label.text-label-sm') && (q('header span.font-label.text-label-sm').textContent = title);
      dayCard.innerHTML = '';
      if (scn) {
        const e = scn.e, ttl = scn.kind === 'enter' ? 'دخول القمر في برج العقرب' : scn.kind === 'exit' ? 'خروج القمر من برج العقرب' : 'القمر في برج العقرب';
        const line = scn.kind === 'enter' ? 'يدخل الساعة ' + hmText(e.enter) + '، ويخرج ' + gdText(e.exit) + ' الساعة ' + hmText(e.exit) + '.' : scn.kind === 'exit' ? 'يخرج الساعة ' + hmText(e.exit) + '.' : 'يخرج ' + gdText(e.exit) + ' الساعة ' + hmText(e.exit) + '.';
        const r = plainRow('العقرب', ttl + ' — ' + line + ' يُستحب تجنّب السفر وعقد الزواج ما دام القمر في برج العقرب.'); dayCard.appendChild(r);
      }
      if (o) o.split(' · ').forEach((x) => dayCard.appendChild(occRow(x, SAD.test(x))));
      a.forEach((e) => dayCard.appendChild(linkRow('أعمال', String(e.title).trim(), e.id)));
      cu.forEach((c) => { const r = plainRow('مناسبتي', c.t); const b = document.createElement('button'); b.type = 'button'; b.textContent = 'حذف'; b.className = 'font-label text-label-sm text-light-error shrink-0'; b.onclick = () => { CUST = CUST.filter((x) => x.id !== c.id); saveCust(); renderCalendar(); renderUpcoming(); }; r.appendChild(b); dayCard.appendChild(r); });
      if (!dayCard.children.length) { const r = occRow('لا توجد مناسبة مسجّلة في هذا اليوم.', false); q('span', r).remove(); dayCard.appendChild(r); }
      // أعمال الشهر العامة
      monthHead.textContent = 'أعمال ' + MN[h.m - 1] + ' العامة';
      monthCard.innerHTML = '';
      gen.forEach((e) => monthCard.appendChild(linkRow('الشهر', String(e.title).trim(), e.id)));
      monthCard.parentElement.classList.toggle('hidden', !gen.length);
    }

    function renderUpcoming() {
      const L = [], d = new Date();
      for (let i = 0; i < 120 && L.length < 6; i++) {
        const h = hij(d), k = key(h), cu = CK[k], scn = SCMAP[ymd(d)];
        let o = OCC[k] || (cu ? cu.map((c) => c.t).join(' · ') : '');
        const isE = !!(scn && scn.kind === 'enter'); if (isE) o = o ? 'دخول القمر في برج العقرب · ' + o : 'دخول القمر في برج العقرب';
        if (o && i > 0) L.push({ d: new Date(d), h, o, i });
        d.setDate(d.getDate() + 1);
      }
      upPanel.innerHTML = '';
      L.forEach((x) => {
        const sad = SAD.test(x.o), r = mk(sad ? tplUpSad : tplUp), sp = r.querySelectorAll('span');
        sp[0].textContent = x.i === 1 ? 'غداً' : 'بعد ' + AR(x.i);
        if (sad !== (r === tplUpSad)) { /* قالب الحزين من الستيتش نفسه */ }
        sp[1].textContent = x.o.split(' · ')[0]; sp[2].textContent = AR(x.h.d) + ' ' + MN[x.h.m - 1];
        r.style.cursor = 'pointer'; r.addEventListener('click', () => { sel = new Date(x.d); view = monthStart(sel); renderCalendar(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
        upPanel.appendChild(r);
      });
      if (!L.length) upPanel.innerHTML = '<div class="p-gutter-md font-body text-body-md text-light-on-surface-variant text-center">لا مناسبات قريبة.</div>';
    }

    // ===== مواقيت الأهلّة (القمر في العقرب) بحسب السنة الهجرية =====
    let ahYear = hij(new Date()).y;
    function renderAhilla() {
      $('ahilla-year-label').textContent = 'سنة ' + AR(ahYear) + ' هـ';
      const now = Date.now();
      const L = SCENTRIES.filter((e) => hij(ymdDate(e.enterDate || String(e.enter).slice(0, 10))).y === ahYear);
      $('ahilla-months-list').innerHTML = L.length ? L.map((e) => {
        const h = hij(ymdDate(e.enterDate || String(e.enter).slice(0, 10))), past = e.exit && Date.parse(e.exit) < now;
        return '<div class="py-gutter-sm flex items-center justify-between gap-gutter-md"' + (past ? ' style="opacity:.55"' : '') + '>' +
          '<span class="inline-flex items-center justify-center min-w-[96px] px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-low border border-light-secondary/30 text-light-secondary font-label text-label-sm shrink-0">' + MN[h.m - 1] + '</span>' +
          '<div class="flex flex-col gap-0.5 flex-1 min-w-0 text-right"><span class="font-body text-body-md text-light-on-surface tabular-nums">يدخل: ' + gdText(e.enter) + ' ' + hmText(e.enter) + '</span>' +
          '<span class="font-body text-body-md text-light-on-surface tabular-nums">يخرج: ' + (e.exit ? gdText(e.exit) + ' ' + hmText(e.exit) : '—') + '</span>' +
          '<span class="font-label text-label-sm text-light-on-surface-variant">' + (e.computed ? 'محسوب بطريقة الكرّاس' : 'من كرّاس مواقيت الأهلّة') + '</span></div></div>';
      }).join('') : '<div class="py-gutter-md font-body text-body-md text-light-on-surface-variant text-center">لا بيانات لهذه السنة.</div>';
    }
    $('year-prev').addEventListener('click', () => { ahYear--; renderAhilla(); });
    $('year-next').addEventListener('click', () => { ahYear++; renderAhilla(); });

    // ===== التنقل بين الأشهر =====
    $('cal-prev-month').addEventListener('click', () => { const d = new Date(view); d.setDate(d.getDate() - 2); view = monthStart(d); sel = new Date(view); renderCalendar(); });
    $('cal-next-month').addEventListener('click', () => { const d = new Date(view); d.setDate(d.getDate() + 32); view = monthStart(d); sel = new Date(view); renderCalendar(); });

    // ===== أكورديونات الستيتش =====
    function accordion(btnId, panelId, chevId) {
      const btn = $(btnId), panel = $(panelId), chev = $(chevId);
      btn.addEventListener('click', () => { const hid = panel.classList.contains('hidden'); panel.classList.toggle('hidden', !hid); btn.setAttribute('aria-expanded', hid ? 'true' : 'false'); chev.style.transform = hid ? 'rotate(0deg)' : 'rotate(90deg)'; });
    }
    accordion('upcoming-toggle', 'upcoming-panel', 'upcoming-chevron');
    accordion('ahilla-toggle', 'ahilla-panel', 'ahilla-chevron');

    // ===== إضافة مناسبة: تُحفظ في اليوم الهجري المحدَّد وتتكرر كل سنة =====
    const addForm = $('add-occasion-form'), occInput = $('occasion-title-input');
    $('btn-add-occasion').addEventListener('click', () => { const hid = addForm.classList.contains('hidden'); addForm.classList.toggle('hidden', !hid); if (hid) occInput.focus(); });
    addForm.addEventListener('submit', (e) => {
      e.preventDefault(); const val = (occInput.value || '').trim(); if (!val) return;
      const h = hij(sel); CUST.push({ id: 'c' + Date.now(), t: val, m: h.m, d: h.d }); saveCust();
      occInput.value = ''; addForm.classList.add('hidden'); renderCalendar(); renderUpcoming();
    });
    const customList = $('custom-occasions-list'); if (customList) customList.classList.add('hidden');

    renderCalendar(); renderUpcoming(); renderAhilla();
  }
}
