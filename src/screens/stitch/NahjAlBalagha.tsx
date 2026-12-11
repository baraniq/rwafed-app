// @ts-nocheck
// منقول حرفيًا من الستيتش: _44\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { loadNahj, nahjSave, nahjLast, nahjSetLast, plain, nahjBody } from '../../stitch/nahj';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
      function toArabicNum(n) {
        return String(n).replace(/\d/g, function (d) { return ARABIC_DIGITS[Number(d)]; });
      }

      var DATA = window.__rwNahj;
      var currentTab = 'khutab';
      var listEl = document.getElementById('nahj-list');
      var countEl = document.getElementById('nahj-count');
      var searchInput = document.getElementById('nahj-search');
      var readerEl = document.getElementById('nahj-reader');
      var readerTitle = document.getElementById('reader-title');
      var readerBody = nahjBody(document.getElementById('reader-body'));
      var continueLabel = document.getElementById('continue-label');

      function openReader(item) {
        readerTitle.textContent = item.title;
        readerBody.innerHTML = item.html;
        nahjSetLast(item);
        continueLabel.textContent = item.title;
        readerEl.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      document.getElementById('reader-close-btn').addEventListener('click', function () {
        readerEl.classList.add('hidden');
      });

      document.getElementById('continue-reading-btn').addEventListener('click', function () {
        openReader(nahjLast(DATA) || DATA.khutab.items[0]);
      });

      var lastItem = nahjLast(DATA); continueLabel.textContent = lastItem ? lastItem.title : DATA.khutab.items[0].title;
      function render() {
        var q = (searchInput.value || '').trim();
        var sourceItems = [];
        if (currentTab === 'saved') {
          ['khutab', 'kutub', 'hikam'].forEach(function (k) {
            DATA[k].items.forEach(function (it) { if (it.saved) sourceItems.push(it); });
          });
          countEl.textContent = toArabicNum(sourceItems.length) + ' محفوظة';
        } else {
          sourceItems = DATA[currentTab].items;
          countEl.textContent = q ? toArabicNum(sourceItems.length) + ' نتيجة' : DATA[currentTab].countLabel;
        }

        var filtered = sourceItems.filter(function (it) {
          return !q || it.title.indexOf(q) !== -1 || it.excerpt.indexOf(q) !== -1 || it.plain.indexOf(plain(q)) !== -1;
        });
        if (q) countEl.textContent = toArabicNum(filtered.length) + ' نتيجة';

        listEl.innerHTML = '';
        filtered.forEach(function (item) {
          var card = document.createElement('article');
          card.className = 'bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex items-start gap-gutter-sm';
          card.innerHTML =
            '<span class="w-9 h-9 rounded-md bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center font-mono text-label-lg tabular-nums shrink-0">' + toArabicNum(item.num) + '</span>' +
            '<div class="flex flex-col gap-1 min-w-0 flex-1">' +
              '<div class="flex items-center justify-between gap-2">' +
                '<button type="button" class="open-item-btn font-title text-title-md text-light-on-surface text-right hover:text-light-primary">' + item.title + '</button>' +
                '<button type="button" aria-label="حفظ في المفضلة" class="save-item-btn text-light-secondary shrink-0">' +
                  '<span class="material-symbols-outlined text-title-md" style="font-variation-settings: \'FILL\' ' + (item.saved ? 1 : 0) + ';" aria-hidden="true">bookmark</span>' +
                '</button>' +
              '</div>' +
              '<p class="font-body text-body-md text-light-on-surface-variant text-pretty">' + item.excerpt + '</p>' +
            '</div>';

          card.querySelector('.open-item-btn').addEventListener('click', function () { openReader(item); });
          card.querySelector('.save-item-btn').addEventListener('click', function () {
            item.saved = !item.saved;
            nahjSave(DATA);
            render();
          });
          listEl.appendChild(card);
        });
      }

      document.querySelectorAll('.nahj-tab-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          currentTab = btn.getAttribute('data-nahj-tab');
          document.querySelectorAll('.nahj-tab-btn').forEach(function (b) {
            var active = b.getAttribute('data-nahj-tab') === currentTab;
            b.classList.toggle('bg-light-primary', active);
            b.classList.toggle('text-light-on-primary', active);
            b.classList.toggle('bg-light-surface-container-lowest', !active);
            b.classList.toggle('border', !active);
            b.classList.toggle('border-light-outline-variant', !active);
            b.classList.toggle('text-light-on-surface', !active);
          });
          render();
        });
      });

      searchInput.addEventListener('input', render);
      render();
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function NahjAlBalagha() {
  useEffect(() => { let off, alive = true; loadNahj().then((d) => { if (alive) { window.__rwNahj = d; off = runStitch(); } }); return () => { alive = false; if (off) off(); }; }, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 flex flex-col justify-between pb-10">
      <div>
        {/* Contextual Detail Header */}
        <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-light-outline-variant bg-light-surface/75 backdrop-blur-md sticky top-0 z-10">
          <a href={'#/more'} aria-label={'العودة إلى المزيد'} className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_forward
            </span>
          </a>
          <div className="flex flex-col items-center text-center min-w-0">
            <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
              نهج البلاغة
            </h1>
            <span className="font-label text-label-sm text-light-secondary">
              كلام أمير المؤمنين علي (ع) – جمع الشريف الرضي
            </span>
          </div>
          <div className="w-10 h-10 shrink-0" aria-hidden={'true'}>
          </div>
        </header>
        <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-md">
          {/* Offline Search Bar */}
          <div className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg px-gutter-md py-2 flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden={'true'}>
              search
            </span>
            <input id={'nahj-search'} type={'search'} placeholder={'ابحث في الخطب والكتب والحكم...'} className="min-w-0 flex-1 bg-transparent border-0 p-0 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-0" />
          </div>
          {/* Tabs: الخطب | الكتب | الحكم | المحفوظة */}
          <nav aria-label={'أقسام نهج البلاغة'} className="grid grid-cols-4 gap-1.5">
            <button type={'button'} data-nahj-tab={'khutab'} className="nahj-tab-btn py-1.5 px-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">
              الخطب
            </button>
            <button type={'button'} data-nahj-tab={'kutub'} className="nahj-tab-btn py-1.5 px-2 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm">
              الكتب
            </button>
            <button type={'button'} data-nahj-tab={'hikam'} className="nahj-tab-btn py-1.5 px-2 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm">
              الحكم
            </button>
            <button type={'button'} data-nahj-tab={'saved'} className="nahj-tab-btn py-1.5 px-2 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm">
              المحفوظة
            </button>
          </nav>
          {/* Continue Reading Banner */}
          <button id={'continue-reading-btn'} type={'button'} className="w-full bg-light-surface-container-low/75 backdrop-blur-sm border border-dashed border-light-secondary rounded-lg px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm hover:bg-light-surface-variant transition-colors">
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md text-light-secondary" aria-hidden={'true'}>
                keyboard_return
              </span>
              <span className="font-title text-title-md text-light-on-surface">
                متابعة القراءة
              </span>
            </div>
            <span id={'continue-label'} className="font-label text-label-sm text-light-secondary tabular-nums">
              الحكمة ١١
            </span>
          </button>
          {/* Count Row */}
          <div className="flex items-center justify-between px-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              بحث دون إنترنت
            </span>
            <span id={'nahj-count'} className="font-mono text-label-lg text-light-primary tabular-nums">
              ٢٤١ خطبة
            </span>
          </div>
          {/* Selected Item Reader Card (hidden until clicked) */}
          <section id={'nahj-reader'} aria-label={'نص القراءة'} className="hidden bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-t-4 border-t-light-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 id={'reader-title'} className="font-headline text-headline-md text-light-on-surface">
              </h2>
              <button id={'reader-close-btn'} type={'button'} aria-label={'إغلاق القراءة'} className="w-8 h-8 rounded bg-light-surface-container-low/75 backdrop-blur-sm text-light-on-surface flex items-center justify-center">
                <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                  close
                </span>
              </button>
            </div>
            <p id={'reader-body'} className="font-body text-body-md text-light-on-surface leading-relaxed text-pretty">
            </p>
          </section>
          {/* Items List */}
          <div id={'nahj-list'} className="flex flex-col gap-gutter-sm">
          </div>
        </main>
      </div>
    </div>
    </>
  );
}
