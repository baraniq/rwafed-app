// @ts-nocheck
/** سكربت شاشة الستيتش 46 «جامع أحاديث الشيعة» بأصناف عناصره نفسها، والبيانات من /data/jamea (روافد ك، مصدرها ablibrary.net) */
const ORD = ['المجلد الأول','المجلد الثاني','المجلد الثالث','المجلد الرابع','المجلد الخامس','المجلد السادس','المجلد السابع','المجلد الثامن','المجلد التاسع','المجلد العاشر','المجلد الحادي عشر','المجلد الثاني عشر','المجلد الثالث عشر','المجلد الرابع عشر','المجلد الخامس عشر','المجلد السادس عشر','المجلد السابع عشر','المجلد الثامن عشر','المجلد التاسع عشر','المجلد العشرون','المجلد الحادي والعشرون','المجلد الثاني والعشرون','المجلد الثالث والعشرون','المجلد الرابع والعشرون','المجلد الخامس والعشرون','المجلد السادس والعشرون'];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/** وسم مصدر الحديث في أوله (مثل «كا 30 ج 1 -») بطريقة روافد ك (jamea srcTag) */
const ABR = { 'يب': 'التهذيب', 'صا': 'الاستبصار', 'كا': 'الكافي', 'كافي': 'الكافي', 'فقيه': 'الفقيه', 'ئل': 'الوسائل', 'ك': 'المستدرك', 'مستدرك': 'المستدرك', 'تهذيب': 'التهذيب' };
const ARd = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);
function srcTag(t) { const m = String(t).match(/^\s*([^\d\-()]{1,24}?)\s(\d{1,4})(?:\s*-?\s*ج\s*(\d{1,2}))?\s*-\s*/); if (!m) return null;
  const w = m[1].trim(); if (w.split(' ').length > 3) return null; return (ABR[w] || w) + ' ' + ARd(m[2]) + (m[3] ? ' ج' + ARd(m[3]) : ''); }
let IDX = null;
const VOLS = {};
const loadIdx = () => IDX || (IDX = fetch('/data/jamea/index.json').then((r) => r.json()));
const loadVol = (n) => VOLS[n] || (VOLS[n] = fetch('/data/jamea/v' + n + '.json').then((r) => r.json()));

export function runJamea() {
  let alive = true, io = null;
  loadIdx().then((idx) => { if (alive) init(idx); });
  return () => { alive = false; if (io) io.disconnect(); };

  function init(idx) {
    var ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    function toArabicNum(n) { return String(n).replace(/\d/g, function (d) { return ARABIC_DIGITS[Number(d)]; }); }
    function formatArabicCount(n) { return toArabicNum(Number(n).toLocaleString('en-US')).replace(/,/g, '٬'); }

    var VOLUMES = idx.vols.map(function (v) {
      var g = v.g.map(function (x) { return x[0]; });
      return { num: v.v, title: ORD[v.v - 1], desc: g.length > 1 ? g[0] + ' ... ' + g[g.length - 1] : (g[0] || ''), hadiths: v.n, chapters: v.b.length, babs: v.b.map(function (b) { return b[0]; }).join(' ') };
    });
    var byNum = function (n) { return VOLUMES.find(function (v) { return v.num === n; }); };
    var INDEX_BOOKS = [];
    idx.vols.forEach(function (v) { v.g.forEach(function (x) { INDEX_BOOKS.push({ title: x[0], vol: v.v }); }); });

    var FAVORITES = [];
    try { var savedFavs = localStorage.getItem('tarteel_jami_favs'); if (savedFavs) { var parsed = JSON.parse(savedFavs); if (Array.isArray(parsed)) FAVORITES = parsed.filter(function (f) { return byNum(f.volNum); }); } } catch (e) {}
    function saveFavorites() { try { localStorage.setItem('tarteel_jami_favs', JSON.stringify(FAVORITES)); } catch (e) {} }
    function isFav(volNum) { return FAVORITES.some(function (f) { return f.volNum === volNum; }); }
    function toggleFav(v, first) {
      if (isFav(v.num)) FAVORITES = FAVORITES.filter(function (f) { return f.volNum !== v.num; });
      else FAVORITES.unshift({ volNum: v.num, volTitle: v.title, title: first.title, text: first.text });
      saveFavorites();
    }

    var activeTab = 'volumes';
    var queryInput = document.getElementById('jami-query');
    var volumesEl = document.getElementById('tab-volumes');
    var indexEl = document.getElementById('tab-index');
    var favsEl = document.getElementById('tab-favorites');
    var summaryEl = document.getElementById('jami-summary');
    var readerEl = document.getElementById('volume-reader');
    if (!readerEl) return;

    document.getElementById('reader-close-btn').addEventListener('click', function () { readerEl.classList.add('hidden'); if (io) io.disconnect(); });

    function hadithBox(s, idx, favActive) {
      var box = document.createElement('div');
      box.className = 'bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs';
      var tg = srcTag(s.text);
      var pageTag = (tg || s.page) ? '<span class="font-mono text-label-sm text-light-on-surface-variant tabular-nums shrink-0">' + (tg ? esc(tg) + (s.page ? ' · ' : '') : '') + (s.page ? 'ص ' + toArabicNum(s.page) : '') + '</span>' : '';
      box.innerHTML =
        '<div class="flex items-center justify-between gap-2">' +
          '<span class="font-label text-label-sm text-light-primary">' + esc(s.title) + '</span>' +
          pageTag +
        '</div>' +
        '<p class="font-body text-body-md text-light-on-surface leading-relaxed text-pretty">' + esc(s.text) + '</p>' +
        (idx === 0 ? (
          '<div class="flex items-center justify-end gap-gutter-xs pt-gutter-xs">' +
            '<button type="button" id="reader-fav-btn" class="inline-flex items-center gap-1 px-gutter-sm py-1 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-secondary font-label text-label-sm">' +
              '<span class="material-symbols-outlined text-body-md" style="font-variation-settings: \'FILL\' ' + (favActive ? 1 : 0) + ';" aria-hidden="true">bookmark</span>' +
              '<span>' + (favActive ? 'في المفضلة' : 'حفظ في المفضلة') + '</span>' +
            '</button>' +
          '</div>'
        ) : '');
      return box;
    }

    function openVolume(v) {
      if (!v) return;
      document.getElementById('reader-vol-num').textContent = 'المجلد ' + toArabicNum(v.num) + ' • ' + formatArabicCount(v.hadiths) + ' حديثاً • ' + toArabicNum(v.chapters) + ' باباً';
      document.getElementById('reader-vol-title').textContent = v.title;
      document.getElementById('reader-vol-desc').textContent = v.desc;
      var container = document.getElementById('reader-hadiths');
      container.innerHTML = '';
      readerEl.classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      loadVol(v.num).then(function (d) {
        if (!alive) return;
        var items = d.h.map(function (h) { return { title: (d.b[h[2]] || {}).t || '', text: h[3], page: h[4] }; });
        if (!items.length) return;
        try { localStorage.setItem('rawafed_jami_last', JSON.stringify({ num: v.num, title: items[0].title })); } catch (e) {}
        setContinue();
        var favActive = isFav(v.num), shown = 0, STEP = 30;
        function more() {
          var end = Math.min(items.length, shown + STEP);
          for (; shown < end; shown++) container.appendChild(hadithBox(items[shown], shown, favActive));
          if (shown >= items.length && io) io.disconnect();
        }
        more();
        var favBtn = document.getElementById('reader-fav-btn');
        if (favBtn) favBtn.addEventListener('click', function () {
          toggleFav(v, items[0]);
          openVolume(v);
          if (activeTab === 'favorites') renderFavorites();
        });
        // تحميل بقية الأحاديث عند بلوغ آخر المعروض
        if (io) io.disconnect();
        var sentinel = document.createElement('div');
        sentinel.style.height = '1px';
        container.parentNode.appendChild(sentinel);
        io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { more(); if (io) { io.unobserve(sentinel); io.observe(sentinel); } } }, { rootMargin: '600px 0px' });
        io.observe(sentinel);
      });
    }

    function setContinue() {
      var last = null;
      try { last = JSON.parse(localStorage.getItem('rawafed_jami_last') || 'null'); } catch (e) {}
      var v = (last && byNum(last.num)) || VOLUMES[0];
      var btn = document.getElementById('continue-reading-btn');
      if (!btn || !v) return;
      var spans = btn.querySelectorAll('.flex-col > span');
      if (spans[0]) spans[0].textContent = 'تابع القراءة — ' + v.title;
      if (spans[1]) spans[1].textContent = (last && last.num === v.num && last.title) || idx.vols.find(function (x) { return x.v === v.num; }).b[0][0];
      btn.onclick = function () { openVolume(v); };
    }
    setContinue();

    function renderVolumes() {
      var q = (queryInput.value || '').trim();
      var list = VOLUMES.filter(function (v) {
        if (!q) return true;
        return (v.title + ' ' + v.desc + ' ' + v.num + ' ' + toArabicNum(v.num) + ' ' + v.babs).indexOf(q) !== -1;
      });
      var totalH = list.reduce(function (acc, v) { return acc + v.hadiths; }, 0);
      summaryEl.textContent = toArabicNum(list.length) + ' مجلّداً — ' + formatArabicCount(totalH) + ' حديثاً';
      volumesEl.innerHTML = '';
      if (!list.length) {
        volumesEl.innerHTML = '<div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg text-center font-body text-body-md text-light-on-surface-variant">لا توجد مجلدات مطابقة للبحث.</div>';
        return;
      }
      list.forEach(function (v) {
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'w-full text-right bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex items-center gap-gutter-md hover:bg-light-surface-container-low';
        card.innerHTML =
          '<span class="w-11 h-11 rounded-md bg-light-secondary-container text-light-on-secondary-container font-mono text-title-md tabular-nums flex items-center justify-center shrink-0">' + toArabicNum(v.num) + '</span>' +
          '<div class="flex-1 flex flex-col gap-gutter-xs min-w-0">' +
            '<span class="font-title text-title-md text-light-primary">' + v.title + '</span>' +
            '<p class="font-body text-body-md text-light-on-surface-variant text-pretty">' + esc(v.desc) + '</p>' +
            '<div class="flex items-center gap-gutter-xs flex-wrap pt-1">' +
              '<span class="px-gutter-sm py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums">' + formatArabicCount(v.hadiths) + ' حديثاً</span>' +
              '<span class="px-gutter-sm py-0.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant font-label text-label-sm tabular-nums">' + toArabicNum(v.chapters) + ' باباً</span>' +
            '</div>' +
          '</div>';
        card.addEventListener('click', function () { openVolume(v); });
        volumesEl.appendChild(card);
      });
    }

    function renderIndex() {
      var q = (queryInput.value || '').trim();
      var list = INDEX_BOOKS.filter(function (b) { return !q || b.title.indexOf(q) !== -1; });
      summaryEl.textContent = toArabicNum(list.length) + ' كتاباً فقهياً';
      indexEl.innerHTML = '';
      list.forEach(function (b) {
        var row = document.createElement('button');
        row.type = 'button';
        row.className = 'w-full text-right bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low';
        row.innerHTML =
          '<span class="font-title text-title-md text-light-on-surface">' + esc(b.title) + '</span>' +
          '<span class="px-gutter-sm py-0.5 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-primary shrink-0">المجلد ' + toArabicNum(b.vol) + '</span>';
        row.addEventListener('click', function () { openVolume(byNum(b.vol)); });
        indexEl.appendChild(row);
      });
    }

    function renderFavorites() {
      summaryEl.textContent = toArabicNum(FAVORITES.length) + ' أحاديث محفوظة';
      favsEl.innerHTML = '';
      if (!FAVORITES.length) {
        favsEl.innerHTML = '<div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg text-center font-body text-body-md text-light-on-surface-variant">لم تحفظ أي حديث في المفضلة بعد.</div>';
        return;
      }
      FAVORITES.forEach(function (f) {
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'w-full text-right bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs hover:bg-light-surface-container-low';
        card.innerHTML =
          '<span class="font-label text-label-sm text-light-secondary">' + esc(f.volTitle) + ' • ' + esc(f.title) + '</span>' +
          '<p class="font-body text-body-md text-light-on-surface text-pretty">' + esc(f.text) + '</p>';
        card.addEventListener('click', function () { openVolume(byNum(f.volNum)); });
        favsEl.appendChild(card);
      });
    }

    function renderActiveTab() {
      volumesEl.classList.toggle('hidden', activeTab !== 'volumes');
      indexEl.classList.toggle('hidden', activeTab !== 'index');
      favsEl.classList.toggle('hidden', activeTab !== 'favorites');
      if (activeTab === 'volumes') renderVolumes();
      else if (activeTab === 'index') renderIndex();
      else renderFavorites();
    }

    document.querySelectorAll('.jami-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeTab = btn.getAttribute('data-tab');
        document.querySelectorAll('.jami-tab').forEach(function (b) {
          var active = b.getAttribute('data-tab') === activeTab;
          b.classList.toggle('bg-light-primary', active);
          b.classList.toggle('text-light-on-primary', active);
          b.classList.toggle('text-light-on-surface-variant', !active);
        });
        renderActiveTab();
      });
    });
    document.getElementById('jami-search-btn').addEventListener('click', renderActiveTab);
    queryInput.addEventListener('input', renderActiveTab);
    renderActiveTab();
  }
}
