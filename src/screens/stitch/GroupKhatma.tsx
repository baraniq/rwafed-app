// @ts-nocheck
// منقول حرفيًا من الستيتش: _29\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { loadGroup, commitKhatmat, commitFeed } from '../../stitch/group';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
      function toAr(n) {
        return String(n).replace(/\d/g, function (d) { return ARABIC_DIGITS[Number(d)]; });
      }

      // Tabs
      var tabKhatmat = document.getElementById('tab-khatmat');
      var tabDua = document.getElementById('tab-dua');
      var panelKhatmat = document.getElementById('panel-khatmat');
      var panelDua = document.getElementById('panel-dua');

      function activateTab(which) {
        var isKhatmat = which === 'khatmat';
        tabKhatmat.setAttribute('aria-selected', String(isKhatmat));
        tabDua.setAttribute('aria-selected', String(!isKhatmat));

        if (isKhatmat) {
          tabKhatmat.className = 'inline-flex items-center justify-center gap-gutter-xs py-gutter-sm px-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change';
          tabDua.className = 'inline-flex items-center justify-center gap-gutter-xs py-gutter-sm px-gutter-md rounded-full text-light-on-surface-variant hover:text-light-on-surface font-label text-label-lg transition-colors duration-state-change';
          panelKhatmat.classList.remove('hidden');
          panelKhatmat.classList.add('flex');
          panelDua.classList.add('hidden');
          panelDua.classList.remove('flex');
        } else {
          tabDua.className = 'inline-flex items-center justify-center gap-gutter-xs py-gutter-sm px-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change';
          tabKhatmat.className = 'inline-flex items-center justify-center gap-gutter-xs py-gutter-sm px-gutter-md rounded-full text-light-on-surface-variant hover:text-light-on-surface font-label text-label-lg transition-colors duration-state-change';
          panelDua.classList.remove('hidden');
          panelDua.classList.add('flex');
          panelKhatmat.classList.add('hidden');
          panelKhatmat.classList.remove('flex');
        }
      }

      tabKhatmat.addEventListener('click', function () { activateTab('khatmat'); });
      tabDua.addEventListener('click', function () { activateTab('dua'); });

      // Khatmat State
      var KHATMAT_KEY = 'tarateel_group_khatmat';
      function getInitialKhatmat() {
        var states = { 1: 'read', 2: 'completion' };
        return [
          { id: 'k-rajab', title: 'ختمة رجب', total: 30, hidden: false, states: states }
        ];
      }

      function readKhatmat() { return window.__rwGrp.khatmat; }

      function writeKhatmat(list) { commitKhatmat(list); }

      var khatmatListEl = document.getElementById('khatmat-list');

      function renderKhatmat() {
        var list = readKhatmat();
        if (!list.length) {
          khatmatListEl.innerHTML = '<div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg text-center font-body text-body-md text-light-on-surface-variant">لا توجد ختمات حالياً. أنشئ ختمة جديدة أعلاه.</div>';
          return;
        }

        khatmatListEl.innerHTML = list.map(function (k) {
          var readCount = 0;
          for (var i = 1; i <= k.total; i++) {
            if (k.states[i] === 'read') readCount++;
          }
          var pct = Math.round((readCount / k.total) * 100);

          var gridHtml = '';
          if (!k.hidden) {
            var cells = [];
            for (var j = 1; j <= k.total; j++) {
              var st = k.states[j] || 'available';
              var cls = st === 'read'
                ? 'bg-light-primary text-light-on-primary border-light-primary'
                : st === 'completion'
                  ? 'bg-light-tertiary text-light-on-tertiary border-light-tertiary'
                  : st === 'reserved'
                    ? 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant'
                    : 'bg-light-secondary-container/35 text-light-secondary border-accent/50 hover:bg-light-secondary-container/60';
              cells.push(
                '<button type="button" data-juz-k="' + k.id + '" data-juz-n="' + j + '" class="h-10 rounded-md border font-mono text-title-md tabular-nums flex items-center justify-center transition-colors duration-state-change ' + cls + '">' +
                  toAr(j) +
                '</button>'
              );
            }
            gridHtml =
              '<div class="grid grid-cols-6 gap-1.5">' + cells.join('') + '</div>' +
              '<div class="pt-gutter-sm border-t border-light-outline-variant flex flex-wrap items-center justify-center gap-x-gutter-md gap-y-gutter-xs font-label text-label-sm text-light-on-surface-variant">' +
                '<span class="inline-flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm bg-light-primary" aria-hidden="true"></span>جزء مقروء</span>' +
                '<span class="inline-flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm bg-light-tertiary" aria-hidden="true"></span>تتمة الجزء</span>' +
                '<span class="inline-flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant" aria-hidden="true"></span>محجوز لأحد</span>' +
                '<span class="inline-flex items-center gap-1.5"><span class="w-3 h-3 rounded-sm bg-light-secondary-container/40 border border-accent/60" aria-hidden="true"></span>متاح للحجز</span>' +
              '</div>';
          }

          return (
            '<article class="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">' +
              '<div class="flex items-center justify-between gap-gutter-sm">' +
                '<h3 class="font-headline text-headline-md text-light-on-surface truncate">' + k.title + '</h3>' +
                '<div class="flex items-center gap-gutter-sm shrink-0">' +
                  '<span class="font-label text-label-sm text-light-primary tabular-nums">' + toAr(readCount) + '/' + toAr(k.total) + ' (' + toAr(pct) + '٪)</span>' +
                  '<button type="button" data-delete-k="' + k.id + '" aria-label="حذف ' + k.title + '" class="w-8 h-8 rounded flex items-center justify-center text-light-error hover:bg-light-error-container/40">' +
                    '<span class="material-symbols-outlined text-title-md" aria-hidden="true">delete</span>' +
                  '</button>' +
                  '<button type="button" data-toggle-k="' + k.id + '" class="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant hover:text-light-on-surface">' +
                    '<span class="material-symbols-outlined text-body-md" aria-hidden="true">' + (k.hidden ? 'visibility' : 'visibility_off') + '</span>' +
                    '<span>' + (k.hidden ? 'إظهار' : 'إخفاء') + '</span>' +
                  '</button>' +
                '</div>' +
              '</div>' +
              '<div class="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">' +
                '<div class="h-full bg-light-primary rounded-full transition-all duration-state-change" style="width: ' + Math.max(3, pct) + '%;"></div>' +
              '</div>' +
              gridHtml +
            '</article>'
          );
        }).join('');

        khatmatListEl.querySelectorAll('[data-juz-k]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var kid = btn.getAttribute('data-juz-k');
            var jn = parseInt(btn.getAttribute('data-juz-n'), 10);
            var list = readKhatmat();
            list.forEach(function (k) {
              if (k.id === kid) {
                var cur = k.states[jn] || 'available';
                k.states[jn] = cur === 'available' ? 'reserved' : cur === 'reserved' ? 'completion' : cur === 'completion' ? 'read' : 'available';
              }
            });
            writeKhatmat(list);
            renderKhatmat();
          });
        });

        khatmatListEl.querySelectorAll('[data-toggle-k]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var kid = btn.getAttribute('data-toggle-k');
            var list = readKhatmat();
            list.forEach(function (k) { if (k.id === kid) k.hidden = !k.hidden; });
            writeKhatmat(list);
            renderKhatmat();
          });
        });

        khatmatListEl.querySelectorAll('[data-delete-k]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var kid = btn.getAttribute('data-delete-k');
            var list = readKhatmat().filter(function (k) { return k.id !== kid; });
            writeKhatmat(list);
            renderKhatmat();
          });
        });
      }

      document.getElementById('create-khatma-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var nameInput = document.getElementById('khatma-name-input');
        var juzInput = document.getElementById('khatma-juz-input');
        var title = (nameInput.value || '').trim() || 'ختمة جماعية جديدة';
        var total = Math.max(1, Math.min(30, parseInt(juzInput.value, 10) || 30));
        var list = readKhatmat();
        list.unshift({ id: 'k-' + Date.now(), title: title, total: total, hidden: false, states: {} });
        writeKhatmat(list);
        nameInput.value = '';
        renderKhatmat();
      });

      // Collective Dua Feed
      var DUA_FEED_KEY = 'tarateel_collective_dua_feed';
      var DEFAULT_FEED = [
        {
          id: 'd1',
          date: '٢٠٢٦/٨/١٩',
          time: '٨:١٣:٤٢ ص',
          cat: 'عام',
          text: 'هل فيك خير؟ روي عن أبي جعفر (عليه السلام) قال: إذا أردت أن تعلم أن فيك خيراً فانظر إلى قلبك، فإن كان يحب أهل طاعة الله ويبغض أهل معصيته ففيك خير والله يحبك وإن كان يبغض أهل طاعة الله ويحب أهل معصيته فليس فيك خير والله يبغضك، والمرء مع من أحب. م/ الكافي ج ٢ ص ١٢٧\n\nأدعو الله أن يستجيب دعوات المسلمين وأن يفرّج كرب المكروبين ويرزق الجميع الخير والبركة. اللَّهُمَّ صلِّ على محمد وآل محمد.',
          count: 15,
          prayed: false
        }
      ];

      function readFeed() { return window.__rwGrp.feed; }

      function writeFeed(items) { commitFeed(items); }

      var feedListEl = document.getElementById('dua-feed-list');

      function renderFeed() {
        var items = readFeed();
        feedListEl.innerHTML = items.map(function (item) {
          return (
            '<article class="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">' +
              '<div class="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-xs">' +
                '<span class="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-light-secondary-container/40 text-light-secondary font-label text-label-sm">' + item.cat + '</span>' +
                '<span class="font-label text-label-sm text-light-on-surface-variant tabular-nums">' + item.date + ' • ' + item.time + '</span>' +
              '</div>' +
              '<p class="font-body text-body-lg text-light-on-surface leading-relaxed whitespace-pre-line">' + item.text + '</p>' +
              '<div class="flex items-center justify-end">' +
                '<button type="button" data-pray-id="' + item.id + '" aria-pressed="' + Boolean(item.prayed) + '" class="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full border transition-colors duration-state-change font-label text-label-sm tabular-nums ' + (item.prayed ? 'bg-light-primary text-light-on-primary border-light-primary' : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:bg-light-surface-variant') + '">' +
                  '<span class="material-symbols-outlined text-body-md" style="' + (item.prayed ? "font-variation-settings: 'FILL' 1;" : '') + '" aria-hidden="true">favorite</span>' +
                  '<span>أدعو لك (' + toAr(item.count) + ')</span>' +
                '</button>' +
              '</div>' +
            '</article>'
          );
        }).join('');

        feedListEl.querySelectorAll('[data-pray-id]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var id = btn.getAttribute('data-pray-id');
            var items = readFeed();
            items.forEach(function (x) {
              if (x.id === id) {
                x.prayed = !x.prayed;
                x.count += x.prayed ? 1 : -1;
              }
            });
            writeFeed(items);
            renderFeed();
          });
        });
      }

      document.getElementById('create-dua-req-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var bodyEl = document.getElementById('dua-body-input');
        var catEl = document.getElementById('dua-cat-select');
        var text = (bodyEl.value || '').trim();
        if (!text) return;
        var items = readFeed();
        items.unshift({
          id: 'd-' + Date.now(),
          date: 'اليوم',
          time: 'الآن',
          cat: catEl.value,
          text: text,
          count: 1,
          prayed: true
        });
        writeFeed(items);
        bodyEl.value = '';
        renderFeed();
      });

      var params = new URLSearchParams(window.location.search);
      if (params.get('tab') === 'dua') activateTab('dua');

      renderKhatmat();
      renderFeed();
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function GroupKhatma() {
  useEffect(() => { let off, alive = true; loadGroup().then((d) => { if (alive) { window.__rwGrp = d; off = runStitch(); } }); return () => { alive = false; if (off) off(); }; }, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 flex flex-col justify-between pb-12">
      <div>
        {/* Contextual Detail Header */}
        <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant bg-light-surface/75 backdrop-blur-md sticky top-0 z-10">
          <a href={'#/more'} aria-label={'العودة إلى المزيد'} className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_forward
            </span>
          </a>
          <div className="flex flex-col items-center text-center min-w-0">
            <h1 className="font-headline text-headline-md text-light-on-surface truncate" data-design-text-token={'headline-md'}>
              الختمات الجماعية
            </h1>
            <span className="font-label text-label-sm text-light-on-surface-variant truncate" data-design-text-token={'label-sm'}>
              شارك في ختم القرآن مع المسلمين حول العالم
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-gutter-sm py-1 rounded-full bg-light-surface-variant text-light-primary border border-light-primary/20 font-label text-label-sm shrink-0">
            <span className="w-2 h-2 rounded-full bg-light-primary" aria-hidden={'true'}>
            </span>
            <span>
              مباشر
            </span>
          </span>
        </header>
        <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
          {/* Segmented Tab Bar */}
          <div role={'tablist'} aria-label={'أقسام الختمات الجماعية'} className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-full p-1 grid grid-cols-2 gap-1">
            <button id={'tab-khatmat'} type={'button'} role={'tab'} aria-selected={'true'} aria-controls={'panel-khatmat'} className="inline-flex items-center justify-center gap-gutter-xs py-gutter-sm px-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change">
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                menu_book
              </span>
              <span>
                الختمات
              </span>
            </button>
            <button id={'tab-dua'} type={'button'} role={'tab'} aria-selected={'false'} aria-controls={'panel-dua'} className="inline-flex items-center justify-center gap-gutter-xs py-gutter-sm px-gutter-md rounded-full text-light-on-surface-variant hover:text-light-on-surface font-label text-label-lg transition-colors duration-state-change">
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                favorite
              </span>
              <span>
                الدعاء الجماعي
              </span>
            </button>
          </div>
          {/* TAB 1: الختمات */}
          <section id={'panel-khatmat'} role={'tabpanel'} aria-labelledby={'tab-khatmat'} className="flex flex-col gap-gutter-lg">
            {/* Card: + إنشاء ختمة جديدة */}
            <article className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-t-4 border-t-light-secondary rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-title text-title-md text-light-on-surface flex items-center gap-gutter-xs" data-design-text-token={'title-md'}>
                <span className="material-symbols-outlined text-title-md text-light-secondary" aria-hidden={'true'}>
                  add
                </span>
                <span>
                  إنشاء ختمة جديدة
                </span>
              </h2>
              <form id={'create-khatma-form'} className="flex flex-col gap-gutter-sm">
                <div className="grid grid-cols-12 gap-gutter-sm items-end">
                  <div className="col-span-8 flex flex-col gap-gutter-xs">
                    <label htmlFor={'khatma-name-input'} className="font-label text-label-sm text-light-on-surface-variant">
                      اسم الختمة
                    </label>
                    <input id={'khatma-name-input'} type={'text'} placeholder={'اسم الختمة...'} className="w-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
                  </div>
                  <div className="col-span-4 flex flex-col gap-gutter-xs">
                    <label htmlFor={'khatma-juz-input'} className="font-label text-label-sm text-light-on-surface-variant text-center">
                      عدد الأجزاء
                    </label>
                    <input id={'khatma-juz-input'} type={'number'} min={'1'} max={'30'} defaultValue={'30'} className="w-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded px-gutter-sm py-gutter-sm text-center font-mono text-title-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
                  </div>
                </div>
                {/* COMPONENT: button-primary */}
                <button data-component-id={'button-primary'} data-component-type={'button'} data-component-variant={'primary'} type={'submit'} className="w-full inline-flex items-center justify-center gap-gutter-xs bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm rounded border border-light-primary hover:bg-light-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
                  <span className="font-label text-label-lg" data-design-text-token={'label-lg'}>
                    إنشاء
                  </span>
                </button>
              </form>
            </article>
            {/* Khatmat List */}
            <div id={'khatmat-list'} className="flex flex-col gap-gutter-lg">
              {/* Populated by JS */}
            </div>
          </section>
          {/* TAB 2: الدعاء الجماعي */}
          <section id={'panel-dua'} role={'tabpanel'} aria-labelledby={'tab-dua'} className="hidden flex-col gap-gutter-lg">
            {/* Card: اطلب دعاءً من الجماعة */}
            <article className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-t-4 border-t-light-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-title text-title-md text-light-on-surface flex items-center gap-gutter-xs" data-design-text-token={'title-md'}>
                <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden={'true'}>
                  send
                </span>
                <span>
                  اطلب دعاءً من الجماعة
                </span>
              </h2>
              <form id={'create-dua-req-form'} className="flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <input id={'dua-author-input'} type={'text'} placeholder={'اسمك (اختياري)'} className="min-w-0 flex-1 bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
                  <label className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-on-surface cursor-pointer shrink-0">
                    <input id={'dua-anon-check'} type={'checkbox'} defaultChecked className="rounded border-light-outline text-light-primary focus:ring-light-primary" />
                    <span>
                      مجهول
                    </span>
                  </label>
                </div>
                <textarea id={'dua-body-input'} rows={2} placeholder={'اكتب حاجتك أو دعاءك ليؤمّن عليه المؤمنون...'} className="w-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
                <div className="flex items-center justify-between gap-gutter-sm">
                  <select id={'dua-cat-select'} aria-label={'تصنيف الدعاء'} className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-full px-gutter-md py-gutter-xs font-label text-label-lg text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20">
                    <option value={'عام'}>
                      عام
                    </option>
                    <option value={'شفاء'}>
                      شفاء
                    </option>
                    <option value={'رزق'}>
                      رزق
                    </option>
                    <option value={'تيسير أمر'}>
                      تيسير أمر
                    </option>
                  </select>
                  <button type={'submit'} className="inline-flex items-center justify-center gap-gutter-xs bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm rounded border border-light-primary hover:bg-light-primary-container transition-colors duration-state-change font-label text-label-lg">
                    <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                      send
                    </span>
                    <span>
                      طلب الدعاء
                    </span>
                  </button>
                </div>
              </form>
            </article>
            {/* Collective Prayer Feed */}
            <div id={'dua-feed-list'} className="flex flex-col gap-gutter-md">
              {/* Populated by JS */}
            </div>
          </section>
        </main>
      </div>
    </div>
    </>
  );
}
