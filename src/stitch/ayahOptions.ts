// @ts-nocheck
/** خيارات لمس الآية الفعلية: ملاحظات، مجموعات، علامة، تلوين، تكرار، مقطع، تذكير مجدول، مشاركة، متشابهات، بحث في القرآن كله. */
import { getAyat, getSurahs, arDigits } from '../lib/quran';
import { schedule } from '../lib/notify';
import { openCard, KIND } from './ayahCards';
export { applyColors, applyBookmarks } from './ayahCards';
const J = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch (e) { return d; } };
const S = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const nrm = (t) => String(t).replace(/[ً-ٰٟۖ-ۭـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
const chip = 'px-gutter-sm py-1 rounded-full bg-dark-surface-container border border-dark-outline-variant font-label text-label-sm text-dark-on-surface';
const on = (b, v) => { b.classList.toggle('bg-dark-primary', v); b.classList.toggle('text-dark-on-primary', v); b.classList.toggle('bg-dark-surface-container', !v); b.classList.toggle('text-dark-on-surface', !v); };
const COLORS = [['ذهبي', 'rgba(184,134,11,.22)', '#B8860B'], ['أخضر', 'rgba(112,90,70,.2)', '#C2A68E'], ['أزرق', 'rgba(3,105,161,.2)', '#38BDF8'], ['بنفسجي', 'rgba(126,34,206,.18)', '#7E22CE']];
const COLS = ['آيات التدبر', 'آيات الحفظ اليومي', 'أدعية ومواعظ', 'آيات الأحكام'];


let AYAT = null, SUR = null;
const load = async () => { if (!AYAT) { AYAT = await getAyat(); SUR = await getSurahs(); } };
const lab = (a) => 'سورة ' + SUR[a[0] - 1][1] + ' • آية ' + arDigits(a[1]);

export function searchAll(q, list, nav) {
  list.innerHTML = '<span class="font-label text-label-sm text-dark-on-surface-variant text-center py-1">جارٍ البحث في القرآن كله…</span>';
  load().then(() => {
    const n = nrm(q).trim(); list.innerHTML = '';
    if (!n) { list.innerHTML = '<span class="font-label text-label-sm text-dark-on-surface-variant text-center py-1">اكتب كلمة للبحث في القرآن كله</span>'; return; }
    const hits = AYAT.filter((a) => nrm(a[6] || a[5]).includes(n));
    list.insertAdjacentHTML('beforeend', '<span class="font-label text-label-sm text-dark-primary text-center">' + arDigits(hits.length) + ' آية' + (hits.length > 40 ? ' (أول ٤٠)' : '') + '</span>');
    hits.slice(0, 40).forEach((a) => { const r = document.createElement('button'); r.type = 'button'; r.className = 'text-right bg-dark-surface-container border border-dark-outline-variant rounded px-gutter-sm py-1 flex flex-col gap-0.5'; r.innerHTML = '<span class="font-label text-label-sm text-dark-primary">' + esc(lab(a)) + ' · ص ' + arDigits(a[2]) + '</span><span class="font-quran text-body-md text-dark-on-surface">' + esc(a[5]) + '</span>'; r.onclick = () => nav(a[2]); list.appendChild(r); });
  });
}

export function act(name, c) {
  if (KIND[name]) { openCard(KIND[name], c); return true; }
  const { ayahId, ayahName, detailDrawer, detailTitle, detailList, wordSearchBox, ayahNoteBox, ayahStatus, currentAyah } = c;
  const open = (title) => { if (ayahStatus) ayahStatus.classList.add('hidden'); detailTitle.textContent = title; wordSearchBox.classList.add('hidden'); detailDrawer.classList.remove('hidden'); detailList.innerHTML = ''; };
  const status = (t) => { if (ayahStatus) { ayahStatus.textContent = t; ayahStatus.classList.remove('hidden'); } };
  const text = () => (c.textOf ? c.textOf(ayahId) : '');
  if (name === 'إضافة ملاحظة') {
    open('ملاحظات على ' + ayahName); ayahNoteBox.classList.remove('hidden');
    const inp = document.getElementById('ayah-note-input'), sv = document.getElementById('save-ayah-note');
    const draw = () => { detailList.innerHTML = ''; const l = J('rw_ayah_notes', {})[ayahId] || []; if (!l.length) detailList.innerHTML = '<span class="font-label text-label-sm text-dark-on-surface-variant text-center py-1">لا توجد ملاحظات محفوظة لهذه الآية</span>'; l.forEach((t, i) => { const r = document.createElement('div'); r.className = 'bg-dark-surface-container border border-dark-outline-variant rounded px-gutter-sm py-1 font-label text-label-sm text-dark-on-surface flex justify-between gap-2'; r.innerHTML = '<span>' + esc(t) + '</span><button type="button" aria-label="حذف" class="material-symbols-outlined text-body-md">delete</button>'; r.querySelector('button').onclick = () => { const m = J('rw_ayah_notes', {}); m[ayahId].splice(i, 1); S('rw_ayah_notes', m); draw(); }; detailList.appendChild(r); }); };
    draw(); sv.onclick = () => { const v = inp.value.trim(); if (!v) return; const m = J('rw_ayah_notes', {}); (m[ayahId] = m[ayahId] || []).unshift(v); S('rw_ayah_notes', m); inp.value = ''; draw(); };
    return true;
  }
  if (name === 'إضافة إلى مجموعات') {
    open('إضافة إلى المجموعات');
    const draw = () => { detailList.innerHTML = ''; const m = J('rw_ayah_cols', {}), names = [...COLS, ...(J('rw_ayah_colnames', []))];
      names.forEach((n) => { const has = (m[n] || []).includes(ayahId); const b = document.createElement('button'); b.type = 'button'; b.className = 'w-full flex items-center justify-between px-gutter-sm py-1 rounded border border-dark-outline-variant ' + (has ? 'bg-dark-surface-variant text-dark-primary' : 'bg-dark-surface-container text-dark-on-surface'); b.innerHTML = '<span class="font-label text-label-sm">' + esc(n) + ' (' + arDigits((m[n] || []).length) + ')</span><span class="material-symbols-outlined text-body-md">' + (has ? 'check_circle' : 'add_circle') + '</span>'; b.onclick = () => { const x = J('rw_ayah_cols', {}); x[n] = x[n] || []; const i = x[n].indexOf(ayahId); i >= 0 ? x[n].splice(i, 1) : x[n].push(ayahId); S('rw_ayah_cols', x); draw(); }; detailList.appendChild(b); });
      const nb = document.createElement('button'); nb.type = 'button'; nb.className = chip; nb.textContent = '＋ مجموعة جديدة'; nb.onclick = () => { const n = prompt('اسم المجموعة'); if (n && n.trim()) { S('rw_ayah_colnames', [...J('rw_ayah_colnames', []), n.trim()]); draw(); } }; detailList.appendChild(nb); };
    draw(); return true;
  }
  if (name === 'تلوين الآية') {
    open('تلوين الآية'); const row = document.createElement('div'); row.className = 'flex items-center gap-gutter-xs flex-wrap py-1';
    [...COLORS, ['إزالة', '', '']].forEach(([l, bg, dot]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'inline-flex items-center gap-1 ' + chip; b.innerHTML = (dot ? '<span class="w-3 h-3 rounded-full" style="background:' + dot + '"></span>' : '') + l; b.onclick = () => { const m = J('rw_ayah_col', {}); bg ? (m[ayahId] = bg) : delete m[ayahId]; S('rw_ayah_col', m); applyColors(); status(bg ? 'تم تلوين الآية باللون ' + l : 'أُزيل التلوين'); }; row.appendChild(b); });
    detailList.appendChild(row); return true;
  }
  if (name === 'إضافة علامة مرجعية') {
    detailDrawer.classList.add('hidden'); const m = J('rw_ayah_bm', {}); const mk = !m[ayahId]; mk ? (m[ayahId] = 1) : delete m[ayahId]; S('rw_ayah_bm', m); applyBookmarks();
    const ic = c.btn.querySelector('.material-symbols-outlined'); if (ic) ic.textContent = mk ? 'bookmark_added' : 'bookmark_add'; status(mk ? 'تمت إضافة علامة مرجعية لـ ' + ayahName : 'أُزيلت العلامة المرجعية'); return true;
  }
  if (name === 'تكرار الآية') {
    open('عدد مرات تكرار الآية'); const row = document.createElement('div'); row.className = 'flex gap-gutter-xs flex-wrap py-1';
    [[0, 'بلا تكرار'], [3, '٣ مرات'], [5, '٥ مرات'], [7, '٧ مرات'], [10, '١٠ مرات'], [-1, 'بلا توقف']].forEach(([n, l]) => { const b = document.createElement('button'); b.type = 'button'; b.className = chip; b.textContent = l; on(b, c.getRepeat && c.getRepeat() === n); b.onclick = () => { row.querySelectorAll('button').forEach((x) => on(x, false)); on(b, true); c.setRepeat(n); status(n === 0 ? 'أُلغي التكرار' : 'سيُكرَّر تشغيل ' + ayahName + ': ' + l + ' عند الاستماع'); if (n) c.startAudio(); }; row.appendChild(b); });
    detailList.appendChild(row); return true;
  }
  if (name === 'ضبط تذكير') {
    if (!ayahId) { status('اختر آية أولاً'); return true; }
    open('ضبط تذكير بالآية'); const wrap = document.createElement('div'); wrap.className = 'flex flex-col gap-gutter-xs py-1';
    wrap.innerHTML = '<label class="font-label text-label-sm text-dark-on-surface">وقت التذكير اليومي</label><input type="time" id="rm-t" value="08:00" class="rounded border border-dark-outline-variant bg-transparent p-1 text-dark-on-surface"><button type="button" id="rm-ok" class="' + chip + '">تفعيل التذكير</button><button type="button" id="rm-off" class="' + chip + '">إلغاء تذكير هذه الآية</button>';
    detailList.appendChild(wrap);
    wrap.querySelector('#rm-ok').onclick = async () => { const [h, m] = wrap.querySelector('#rm-t').value.split(':').map(Number); const d = new Date(); d.setHours(h, m, 0, 0); if (d.getTime() <= Date.now()) d.setDate(d.getDate() + 1); schedule({ id: 'ayah-' + ayahId, kind: 'ayah', repeat: 'daily', at: d.getTime(), title: 'تذكير بآية — ' + ayahName, body: text() }); try { if ('Notification' in window && Notification.permission === 'default') await Notification.requestPermission(); } catch (e) {} status('تم ضبط التذكير اليومي ' + wrap.querySelector('#rm-t').value + ' لـ ' + ayahName); };
    wrap.querySelector('#rm-off').onclick = () => { import('../lib/notify').then((n) => { n.cancel('ayah-' + ayahId); status('أُلغي التذكير'); }); };
    return true;
  }
  if (name === 'حفظ مقطع') {
    open('تحديد مقطع التلاوة أو الحفظ'); load().then(() => {
      const [s, a] = ayahId.split('-').map(Number), L = AYAT.filter((x) => x[0] === s && x[1] >= a).slice(0, 12);
      const box = document.createElement('div'); box.className = 'flex flex-col gap-gutter-xs py-1'; box.innerHTML = '<span class="font-label text-label-sm text-dark-on-surface">من: ' + esc(ayahName) + '</span>';
      const ch = document.createElement('div'); ch.className = 'flex gap-1.5 flex-wrap';
      L.forEach((x) => { const b = document.createElement('button'); b.type = 'button'; b.className = chip; b.textContent = 'إلى آية ' + arDigits(x[1]); b.onclick = () => { ch.querySelectorAll('button').forEach((y) => on(y, false)); on(b, true); const m = J('rw_ayah_segs', []); m.unshift({ s, from: a, to: x[1], at: Date.now() }); S('rw_ayah_segs', m.slice(0, 50)); c.setRange(s + '-' + x[1]); status('حُفظ المقطع: ' + SUR[s - 1][1] + ' ' + arDigits(a) + ' ← ' + arDigits(x[1]) + ' — يُشغَّل الآن'); c.startAudio(); }; ch.appendChild(b); });
      box.appendChild(ch); const sv = J('rw_ayah_segs', []); if (sv.length) box.insertAdjacentHTML('beforeend', '<span class="font-label text-label-sm text-dark-on-surface-variant">المقاطع المحفوظة: ' + sv.slice(0, 4).map((z) => esc(SUR[z.s - 1][1]) + ' ' + arDigits(z.from) + '–' + arDigits(z.to)).join(' • ') + '</span>'); detailList.appendChild(box);
    }); return true;
  }
  if (name === 'مشاركة الآية') {
    open('مشاركة الآية'); const row = document.createElement('div'); row.className = 'flex gap-gutter-xs py-1';
    const msg = () => text() + ' (' + ayahName + ')';
    const bt = document.createElement('button'); bt.type = 'button'; bt.className = 'flex-1 ' + chip; bt.textContent = 'مشاركة كنص';
    bt.onclick = async () => { try { if (navigator.share) await navigator.share({ text: msg() }); else { await navigator.clipboard.writeText(msg()); status('نُسخ نص الآية للمشاركة'); } } catch (e) {} };
    const bc = document.createElement('button'); bc.type = 'button'; bc.className = 'flex-1 ' + chip; bc.textContent = 'مشاركة كبطاقة قرآنية';
    bc.onclick = async () => {
      const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1080; const x = cv.getContext('2d'); const g = x.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#0f2a22'); g.addColorStop(1, '#4E3B2B'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1080);
      x.strokeStyle = '#a57e22'; x.lineWidth = 6; x.strokeRect(40, 40, 1000, 1000); x.direction = 'rtl'; x.textAlign = 'center'; x.fillStyle = '#fff'; x.font = '56px "Noto Naskh Arabic", serif';
      const words = text().split(' '), lines = []; let cur = ''; words.forEach((w) => { const t = cur ? cur + ' ' + w : w; if (x.measureText(t).width > 880 && cur) { lines.push(cur); cur = w; } else cur = t; }); if (cur) lines.push(cur);
      const y0 = 540 - (lines.length * 90) / 2; lines.forEach((l, i) => x.fillText(l, 540, y0 + i * 90)); x.fillStyle = '#d9b45a'; x.font = '40px "Noto Naskh Arabic", serif'; x.fillText(ayahName, 540, 960); x.font = '30px sans-serif'; x.fillStyle = '#ffffff99'; x.fillText('روافد', 540, 1010);
      cv.toBlob(async (b) => { const f = new File([b], 'ayah.png', { type: 'image/png' }); try { if (navigator.canShare && navigator.canShare({ files: [f] })) await navigator.share({ files: [f] }); else { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'ayah.png'; a.click(); status('نُزّلت بطاقة الآية'); } } catch (e) {} });
    };
    row.appendChild(bt); row.appendChild(bc); detailList.appendChild(row); return true;
  }
  if (name === 'الآيات المتشابهة') {
    open('الآيات المتشابهة (شبيهه)'); detailList.innerHTML = '<span class="font-label text-label-sm text-dark-on-surface-variant text-center py-1">جارٍ البحث عن المتشابهات…</span>';
    load().then(() => {
      const [s, a] = ayahId.split('-').map(Number), me = AYAT.find((x) => x[0] === s && x[1] === a); if (!me) return;
      const w = nrm(me[6] || me[5]).split(/\s+/).filter(Boolean), res = [];
      AYAT.forEach((o) => { if (o === me) return; const v = nrm(o[6] || o[5]).split(/\s+/).filter(Boolean); let best = 0, bw = '';
        for (let i = 0; i < w.length; i++) for (let j = 0; j < v.length; j++) { let k = 0; while (i + k < w.length && j + k < v.length && w[i + k] === v[j + k]) k++; if (k > best) { best = k; bw = w.slice(i, i + k).join(' '); } }
        if (best >= Math.min(4, w.length) && best >= 3 || (w.length <= 3 && best === w.length)) res.push({ o, best, bw, ratio: best / Math.max(w.length, v.length) }); });
      res.sort((x, y) => y.best - x.best || y.ratio - x.ratio); detailList.innerHTML = '';
      if (!res.length) { detailList.innerHTML = '<span class="font-label text-label-sm text-dark-on-surface-variant text-center py-1">لا توجد آيات متشابهة بعبارة مشتركة طويلة</span>'; return; }
      detailList.insertAdjacentHTML('beforeend', '<span class="font-label text-label-sm text-dark-primary text-center">' + arDigits(res.length) + ' آية تشترك في عبارة (أول ٢٠)</span>');
      res.slice(0, 20).forEach(({ o, best }) => { const r = document.createElement('button'); r.type = 'button'; r.className = 'text-right bg-dark-surface-container border border-dark-outline-variant rounded px-gutter-sm py-1 flex flex-col gap-0.5'; r.innerHTML = '<span class="font-label text-label-sm text-dark-primary">' + esc(lab(o)) + ' · عبارة مشتركة ' + arDigits(best) + ' كلمات</span><span class="font-quran text-body-md text-dark-on-surface">' + esc(o[5]) + '</span>'; r.onclick = () => c.nav(o[2]); detailList.appendChild(r); });
    }); return true;
  }
  return false;
}
