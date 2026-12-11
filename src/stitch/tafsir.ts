// @ts-nocheck
/** سكربت شاشة الستيتش 49 «التفسير والمعاني» بقوالب بطاقاتها نفسها، والنصوص من /data/tafsir (روافد ك) */
import { getAyat, getSurahs, arDigits } from '../lib/quran';
import { setAyat, fmtTafsir, AD } from '../lib/tafsirFmt';

/** أسماء التفاسير كما في روافد ك (TAFASIR) */
const SRC = {
  ahlulbayt: { dir: 'ahl', name: 'التفسير الروائي — ما ورد عن أهل البيت (عليهم السلام)' },
  mizan: { dir: 'mizan', name: 'الميزان في تفسير القرآن — الطباطبائي' },
  amthal: { dir: 'amthal', name: 'الأمثل في تفسير كتاب الله المنزل — مكارم الشيرازي' },
  shubbar: { dir: 'shubbar', name: 'تفسير القرآن الكريم — السيد عبد الله شُبّر' },
  noor: { dir: 'noor', name: 'تفسير النور — الشيخ محسن قراءتي' },
};
const cache = {};
const loadT = (dir, s) => cache[dir + s] || (cache[dir + s] = fetch('/data/tafsir/' + dir + '/' + s + '.json').then((r) => r.json()));

export function runTafsir() {
  let alive = true;
  const params = new URLSearchParams(location.hash.split('?')[1] || '');
  const m = /^(\d+)-(\d+)$/.exec(params.get('ayah') || '');
  const selS = m ? +m[1] : 2, selA = m ? +m[2] : 84;
  const fromMushaf = !!m;

  const main = document.querySelector('main');
  const tabsBox = document.querySelector('section[aria-label="اختيار كتاب التفسير"]');
  if (!main || !tabsBox) return;
  // قالب البطاقة من أول بطاقة في الستيتش، ثم تُزال العينات
  const samples = Array.from(main.querySelectorAll('article:not(#selected-ayah-card)'));
  const tpl = samples[0].cloneNode(true);
  samples.forEach((a) => a.remove());
  // تبويب «النور» بقالب التبويبات نفسه (التفسير الخامس في روافد ك)
  if (!tabsBox.querySelector('[data-source="noor"]')) {
    const t = tabsBox.querySelector('[data-source="shubbar"]').cloneNode(true);
    t.setAttribute('data-source', 'noor');
    t.querySelector('span').textContent = 'النور';
    tabsBox.appendChild(t);
  }

  let current = 'ahlulbayt';
  try { const v = localStorage.getItem('rawafed_tafsir_src'); if (SRC[v]) current = v; } catch (e) {}
  const tabs = tabsBox.querySelectorAll('.tafsir-tab');
  const setTabs = () => tabs.forEach((t) => {
    const active = t.getAttribute('data-source') === current;
    t.setAttribute('aria-pressed', active ? 'true' : 'false');
    if (active) { t.classList.remove('bg-light-surface-container-low', 'text-light-on-surface', 'border', 'border-light-outline-variant'); t.classList.add('bg-light-primary', 'text-light-on-primary'); }
    else { t.classList.remove('bg-light-primary', 'text-light-on-primary'); t.classList.add('bg-light-surface-container-low', 'text-light-on-surface', 'border', 'border-light-outline-variant'); }
  });

  // حجم الخط كما في سكربت الستيتش
  const fontBtn = document.getElementById('tafsir-font-btn'), fontLabel = document.getElementById('tafsir-font-label');
  const fontSteps = [{ label: 'عادي', quran: '22px', body: '15px' }, { label: 'كبير', quran: '26px', body: '17px' }, { label: 'كبير جداً', quran: '30px', body: '19px' }];
  let fontIdx = 0;
  try { const st = parseInt(localStorage.getItem('tarteel_tafsir_font_step') || '0', 10); if (st >= 0 && st < fontSteps.length) fontIdx = st; } catch (e) {}
  function applyFont(i) {
    fontIdx = i % fontSteps.length; const st = fontSteps[fontIdx];
    try { localStorage.setItem('tarteel_tafsir_font_step', String(fontIdx)); } catch (e) {}
    if (fontLabel) fontLabel.textContent = st.label;
    document.querySelectorAll('main article .font-quran').forEach((el) => { el.style.fontSize = st.quran; });
    document.querySelectorAll('main article .border-t > .rw-tfb').forEach((el) => { el.style.fontSize = st.body; });
  }
  if (fontBtn) fontBtn.onclick = () => applyFont(fontIdx + 1);

  const LEG = '<div class="tleg"><span class="tq">آية</span><span class="tm">قول المعصوم (ع)</span><span>كلام المفسّر</span></div>';
  function fill(p, raw, dir) {
    const div = document.createElement('div');
    div.className = p.className.replace(/\s*rw-tfb/g, '') + ' rw-tfb';
    let h; try { h = fmtTafsir(raw, dir); } catch (e) { h = null; }
    if (h == null) div.textContent = raw; else div.innerHTML = LEG + '<div class="tf2">' + h + '</div>';
    div.onclick = (e) => { const f = e.target.closest('sup.fn'); if (!f) return; const n = div.querySelector('#tn-' + AD(f.dataset.n)); if (n) { n.scrollIntoView({ behavior: 'smooth', block: 'center' }); n.classList.add('flash'); setTimeout(() => n.classList.remove('flash'), 1600); } };
    p.replaceWith(div);
    return div;
  }
  const NOTXT = 'لا يوجد في هذا التفسير نصّ لهذه الآية.';
  const copy = (t, btn) => { try { navigator.clipboard.writeText(t); const l = btn.querySelector('span:last-child'); if (l) { l.textContent = 'تم النسخ'; setTimeout(() => { l.textContent = 'نسخ'; }, 1500); } } catch (e) {} };

  Promise.all([getAyat(), getSurahs()]).then(([ayat, surahs]) => {
    if (!alive) return;
    setAyat(ayat);
    const sel = ayat.find((x) => x[0] === selS && x[1] === selA) || ayat.find((x) => x[0] === 2 && x[1] === 84);
    const pageAyat = ayat.filter((x) => x[2] === sel[2] && x[0] === sel[0]);
    const sName = (surahs.find((x) => x[0] === sel[0]) || [])[1] || '';
    const first = pageAyat[0][1], last = pageAyat[pageAyat.length - 1][1];
    const sub = document.getElementById('tafsir-header-subtitle');
    if (sub) sub.textContent = 'سورة ' + sName + ' • ' + (first === last ? 'الآية ' + arDigits(first) : 'الآيات ' + arDigits(first) + '–' + arDigits(last));
    document.querySelectorAll('a[href="#/mushaf"]').forEach((a) => { a.href = '#/mushaf?page=' + sel[2]; });

    function marker(n) {
      const mk = tpl.querySelector('.font-quran > span').cloneNode(true);
      mk.setAttribute('aria-label', 'الآية ' + arDigits(n));
      mk.querySelector('span').textContent = arDigits(n);
      return mk;
    }
    function render() {
      const src = SRC[current];
      loadT(src.dir, sel[0]).then((d) => {
        if (!alive || src !== SRC[current]) return;
        main.querySelectorAll('article.rw-tf').forEach((a) => a.remove());
        const txt = (a) => { const i = d.ayahs[String(a)]; return i == null ? null : i; };
        // البطاقة المحددة عند القدوم من المصحف
        const card = document.getElementById('selected-ayah-card');
        if (fromMushaf && card) {
          card.classList.remove('hidden');
          document.getElementById('selected-ayah-badge').textContent = 'سورة ' + sName + ' • آية ' + arDigits(sel[1]);
          const q = document.getElementById('selected-ayah-quran'); q.textContent = sel[5] + ' '; q.appendChild(marker(sel[1]));
          const i = txt(sel[1]);
          let tp = document.getElementById('selected-ayah-tafsir');
          if (i == null) { tp.textContent = NOTXT; } else { tp = fill(tp, d.texts[i], src.dir); tp.id = 'selected-ayah-tafsir'; }
          const rawSel = i == null ? '' : d.texts[i];
          document.getElementById('selected-ayah-source').textContent = src.name;
          const cb = card.querySelector('button[aria-label="نسخ التفسير"]'); if (cb) cb.onclick = () => copy(rawSel, cb);
        }
        // بطاقة لكل مقطع تفسير: الآيات التي تشترك في النص نفسه تجتمع في بطاقة واحدة
        const groups = [];
        pageAyat.forEach((a) => {
          const i = txt(a[1]), g = groups[groups.length - 1];
          if (g && g.i === i && i != null) g.ayat.push(a); else groups.push({ i, ayat: [a] });
        });
        groups.forEach((g) => {
          const art = tpl.cloneNode(true);
          art.classList.add('rw-tf');
          const q = art.querySelector('.font-quran');
          q.textContent = '';
          g.ayat.forEach((a) => { q.appendChild(document.createTextNode(a[5] + ' ')); q.appendChild(marker(a[1])); q.appendChild(document.createTextNode(' ')); });
          let body = art.querySelector('.border-t > p');
          const raw = g.i == null ? '' : d.texts[g.i];
          if (g.i == null) { body.textContent = NOTXT; body.classList.add('rw-tfb'); } else body = fill(body, raw, src.dir);
          art.querySelector('.tafsir-source').textContent = src.name;
          const n = g.ayat.map((a) => arDigits(a[1])).join('، ');
          const lb = art.querySelector('button[aria-label^="استماع"]'); if (lb) lb.setAttribute('aria-label', 'استماع للآية ' + n);
          const cb = art.querySelector('button[aria-label="نسخ التفسير"]'); if (cb) cb.onclick = () => copy(raw, cb);
          main.appendChild(art);
        });
        applyFont(fontIdx);
        if (fromMushaf && card) card.scrollIntoView({ block: 'start' });
      });
    }
    tabs.forEach((t) => t.addEventListener('click', () => {
      current = t.getAttribute('data-source');
      try { localStorage.setItem('rawafed_tafsir_src', current); } catch (e) {}
      setTabs(); render();
    }));
    setTabs(); render();
  });
  return () => { alive = false; };
}
