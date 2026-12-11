// @ts-nocheck
/** شاشتا الستيتش 43 «المصطلحات الفقهية» و42 «الرسائل العملية»: بيانات روافد ك (terms.json و risalah/*.json)، وواجهة الستيتش نفسها. */
const AR = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);
const jf = (u) => fetch(u).then((r) => r.json());
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const LET = { 'الهمزة': 'ا', 'الألف': 'ا', 'الباء': 'ب', 'التاء': 'ت', 'الثاء': 'ث', 'الجيم': 'ج', 'الحاء': 'ح', 'الخاء': 'خ', 'الدال': 'د', 'الذال': 'ذ', 'الراء': 'ر', 'الزاي': 'ز', 'الزاء': 'ز', 'السين': 'س', 'الشين': 'ش', 'الصاد': 'ص', 'الضاد': 'ض', 'الطاء': 'ط', 'الظاء': 'ظ', 'العين': 'ع', 'الغين': 'غ', 'الفاء': 'ف', 'القاف': 'ق', 'الكاف': 'ك', 'اللام': 'ل', 'الميم': 'م', 'النون': 'ن', 'الهاء': 'ه', 'الواو': 'و', 'الياء': 'ي' };
const CAT = ['risalah', 'fiqh', 'usul', 'rijal'], CATL = ['الرسائل العملية', 'فقهية', 'أصولية', 'رجالية'];

export function runGlossary() {
  let alive = true;
  jf('/data/terms.json').then((raw) => { if (alive) init(raw); }).catch(() => {});
  return () => { alive = false; };
  function init(raw) {
    const T = raw.map((x) => ({ term: x.t, def: x.d, cat: CAT[x.b] || 'fiqh', catLabel: CATL[x.b] || 'فقهية', letter: LET[x.l] || (x.t.replace(/^ال/, '')[0] || '') }));
    const listEl = document.getElementById('glossary-list'), countEl = document.getElementById('glossary-count'), inp = document.getElementById('glossary-search');
    let cat = 'all', letter = 'all', shown = 80;
    // حروف الأبجدية كاملة: الستيتش يعرض بعضها، فتُضاف البقية بنفس القالب
    const chips = [...document.querySelectorAll('.letter-chip')], last = chips[chips.length - 1];
    const have = new Set(chips.map((c) => c.getAttribute('data-letter')));
    let prev = last;
    'اذرزسشصضطظعغفقكلمنهوي'.split('').forEach((ch) => { if (have.has(ch)) return; const c = last.cloneNode(true); c.setAttribute('data-letter', ch); c.textContent = ch; prev.after(c); prev = c; });
    const more = document.createElement('button'); more.type = 'button'; more.className = 'w-full py-gutter-sm font-label text-label-lg text-light-primary'; more.textContent = 'عرض المزيد';
    listEl.after(more);
    function render() {
      const q = (inp.value || '').trim();
      const F = T.filter((t) => (cat === 'all' || t.cat === cat) && (letter === 'all' || t.letter === letter) && (!q || t.term.includes(q) || t.def.includes(q)));
      countEl.textContent = AR(F.length) + ' مصطلحاً';
      listEl.innerHTML = F.slice(0, shown).map((t) => '<article class="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs"><div class="flex items-center justify-between gap-gutter-sm"><div class="flex items-center gap-gutter-sm min-w-0"><span class="w-8 h-8 rounded bg-light-primary text-light-on-primary flex items-center justify-center font-title text-label-lg shrink-0">' + esc(t.letter) + '</span><h2 class="font-title text-title-md text-light-on-surface">' + esc(t.term) + '</h2></div><span class="px-2 py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm shrink-0">' + t.catLabel + '</span></div><p class="font-body text-body-md text-light-on-surface-variant text-pretty whitespace-pre-line">' + esc(t.def) + '</p></article>').join('');
      more.style.display = F.length > shown ? '' : 'none';
    }
    const act = (sel, attr, cur, on, off) => document.querySelectorAll(sel).forEach((c) => { const a = c.getAttribute(attr) === cur; on.forEach((k) => c.classList.toggle(k, a)); off.forEach((k) => c.classList.toggle(k, !a)); });
    document.addEventListener('click', handler);
    function handler(e) {
      const c = e.target.closest('.cat-chip'), l = e.target.closest('.letter-chip');
      if (c) { cat = c.getAttribute('data-cat'); shown = 80; act('.cat-chip', 'data-cat', cat, ['bg-light-primary', 'text-light-on-primary'], ['bg-light-surface-container-lowest', 'border', 'border-light-outline-variant', 'text-light-on-surface']); render(); }
      else if (l) { letter = l.getAttribute('data-letter'); shown = 80; act('.letter-chip', 'data-letter', letter, ['bg-light-secondary-container', 'text-light-on-secondary-container'], ['bg-light-surface-container-lowest', 'border', 'border-light-outline-variant', 'text-light-on-surface']); render(); }
    }
    more.addEventListener('click', () => { shown += 120; render(); });
    inp.addEventListener('input', () => { shown = 80; render(); });
    render();
    const prevOff = () => document.removeEventListener('click', handler);
    window.__rwGlossOff = prevOff;
  }
}

export function runRisalah() {
  let alive = true;
  jf('/data/risalah/index.json').then((idx) => { if (alive) init(idx); }).catch(() => {});
  return () => { alive = false; if (window.__rwRisOff) window.__rwRisOff(); };
  function init(idx) {
    const B = [];
    idx.authors.filter((a) => a.authorId > 0).forEach((a) => a.books.forEach((b) => B.push({ id: b.id, title: b.title.replace(/\s+/g, ' ').trim(), author: a.authorName.replace(/^المرجع\s*/, '').replace(/\s+/g, ' ').trim(), n: b.sectionsCount })));
    const listEl = document.getElementById('fiqh-list'), countEl = document.getElementById('fiqh-count'), inp = document.getElementById('fiqh-search');
    const pM = document.getElementById('preview-marja'), pB = document.getElementById('preview-book'), pS = document.getElementById('preview-masala');
    let topic = 'all', book = null, secs = [];
    const topicOf = (b) => (/المعاملات/.test(b.title) ? 'muamalat' : /الخمس|الزكاة|خمس|زكاة/.test(b.title) ? 'khums' : /العبادات|توضيح|منهج|الاستفتاء|أجوبة/.test(b.title) ? 'ibadat' : 'ibadat');
    document.querySelectorAll('.fiqh-chip')[0] && (document.querySelectorAll('.fiqh-chip')[0].textContent = 'الكل (' + AR(B.length) + ')');
    const back = document.createElement('button'); back.type = 'button'; back.className = 'w-full p-gutter-sm font-label text-label-lg text-light-primary text-start'; back.textContent = '‹ كل الكتب';
    back.style.display = 'none'; listEl.before(back);
    back.addEventListener('click', () => { book = null; inp.value = ''; back.style.display = 'none'; render(); });
    function render() {
      const q = (inp.value || '').trim();
      listEl.innerHTML = '';
      if (!book) {
        const F = B.filter((b) => (topic === 'all' || topicOf(b) === topic) && (!q || (b.title + ' ' + b.author).includes(q)));
        countEl.textContent = AR(F.length) + ' كتاباً';
        F.forEach((m) => { const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'w-full p-gutter-md flex items-center justify-between gap-gutter-sm text-right hover:bg-light-surface-container-low'; btn.innerHTML = '<div class="flex flex-col min-w-0"><span class="font-title text-title-md text-light-on-surface">' + esc(m.title) + '</span><span class="font-body text-body-md text-light-on-surface-variant">' + esc(m.author) + ' • ' + AR(m.n) + ' باباً</span></div><span class="material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden="true">chevron_left</span>'; btn.addEventListener('click', () => open(m)); listEl.appendChild(btn); });
      } else {
        const F = secs.filter((s) => !q || s.title.includes(q) || s.body.includes(q));
        countEl.textContent = AR(F.length) + ' باباً';
        F.slice(0, 120).forEach((s) => { const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'w-full p-gutter-md flex items-center justify-between gap-gutter-sm text-right hover:bg-light-surface-container-low'; btn.innerHTML = '<div class="flex flex-col min-w-0"><span class="font-title text-title-md text-light-on-surface">' + esc(s.title) + '</span><span class="font-body text-body-md text-light-on-surface-variant truncate">' + esc(s.body.slice(0, 90)) + '</span></div><span class="material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden="true">chevron_left</span>'; btn.addEventListener('click', () => { pS.textContent = s.title + '\n\n' + s.body; pS.style.whiteSpace = 'pre-line'; window.scrollTo({ top: 0, behavior: 'smooth' }); }); listEl.appendChild(btn); });
      }
    }
    async function open(m) {
      pM.textContent = m.author; pB.textContent = m.title; pS.textContent = 'جارٍ التحميل…';
      const d = await jf('/data/risalah/' + m.id + '.json').catch(() => null);
      if (!d) { pS.textContent = 'تعذّر تحميل الكتاب'; return; }
      book = m; secs = d.sections || []; inp.value = ''; back.style.display = '';
      pS.textContent = secs.length ? secs[0].title : ''; render(); window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    function handler(e) { const c = e.target.closest('.fiqh-chip'); if (!c) return; topic = c.getAttribute('data-topic'); document.querySelectorAll('.fiqh-chip').forEach((x) => { const a = x.getAttribute('data-topic') === topic; ['bg-light-primary', 'text-light-on-primary'].forEach((k) => x.classList.toggle(k, a)); ['bg-light-surface-container-lowest', 'border', 'border-light-outline-variant', 'text-light-on-surface'].forEach((k) => x.classList.toggle(k, !a)); }); if (!book) render(); }
    document.addEventListener('click', handler);
    window.__rwRisOff = () => document.removeEventListener('click', handler);
    inp.addEventListener('input', render);
    pS.textContent = 'اختر كتاباً من القائمة.';
    render();
  }
}
