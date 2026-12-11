// @ts-nocheck
// منقول حرفيًا من الستيتش: _24\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { loadIst, istEntry } from '../../stitch/istikhara';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var STORAGE_KEY = 'tarateel_istikhara_history';
      var form = document.getElementById('istikhara-form');
      var pageInput = document.getElementById('page-input');
      var pageError = document.getElementById('page-error');

      var btnEtiquette = document.getElementById('btn-etiquette');
      var panelEtiquette = document.getElementById('panel-etiquette');
      var closeEtiquette = document.getElementById('close-etiquette');

      var btnHistory = document.getElementById('btn-history');
      var panelHistory = document.getElementById('panel-history');
      var closeHistory = document.getElementById('close-history');
      var clearHistoryBtn = document.getElementById('clear-history');
      var historyList = document.getElementById('history-list');

      function readHistory() {
        try {
          var raw = localStorage.getItem(STORAGE_KEY);
          if (raw) return JSON.parse(raw);
        } catch (e) {}
        return [];
      }

      function saveHistoryItem(item) {
        try {
          var items = readHistory().filter(function (x) { return x.page !== item.page; });
          items.unshift(item);
          if (items.length > 20) items = items.slice(0, 20);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        } catch (e) {}
      }

      function renderHistory() {
        var items = readHistory();
        if (!items.length) {
          historyList.innerHTML = '<p class="py-gutter-md text-center font-body text-body-md text-light-on-surface-variant">لا توجد استخارات محفوظة بعد.</p>';
          return;
        }
        historyList.innerHTML = items.map(function (item) {
          return (
            '<a href="#/s/IstikharaResult?page=' + item.page + '" class="py-gutter-sm flex items-center justify-between gap-gutter-sm hover:bg-light-surface-container-low px-gutter-xs rounded">' +
              '<div class="flex flex-col">' +
                '<span class="font-title text-title-md text-light-on-surface tabular-nums">صفحة ' + item.page + (item.surah ? ' — سورة ' + item.surah : '') + '</span>' +
                '<span class="font-label text-label-sm text-light-on-surface-variant">' + (item.rating || 'نتيجة محفوظة') + '</span>' +
              '</div>' +
              '<span class="material-symbols-outlined text-light-on-surface-variant text-title-md" aria-hidden="true">chevron_left</span>' +
            '</a>'
          );
        }).join('');
      }

      function togglePanel(btn, panel, otherBtn, otherPanel) {
        var isHidden = panel.classList.contains('hidden');
        if (otherPanel && !otherPanel.classList.contains('hidden')) {
          otherPanel.classList.add('hidden');
          otherBtn.setAttribute('aria-expanded', 'false');
        }
        if (isHidden) {
          panel.classList.remove('hidden');
          btn.setAttribute('aria-expanded', 'true');
        } else {
          panel.classList.add('hidden');
          btn.setAttribute('aria-expanded', 'false');
        }
      }

      btnEtiquette.addEventListener('click', function () {
        togglePanel(btnEtiquette, panelEtiquette, btnHistory, panelHistory);
      });
      closeEtiquette.addEventListener('click', function () {
        panelEtiquette.classList.add('hidden');
        btnEtiquette.setAttribute('aria-expanded', 'false');
      });

      btnHistory.addEventListener('click', function () {
        renderHistory();
        togglePanel(btnHistory, panelHistory, btnEtiquette, panelEtiquette);
      });
      closeHistory.addEventListener('click', function () {
        panelHistory.classList.add('hidden');
        btnHistory.setAttribute('aria-expanded', 'false');
      });

      clearHistoryBtn.addEventListener('click', function () {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
        } catch (e) {}
        renderHistory();
      });

      pageInput.addEventListener('input', function () {
        pageError.classList.add('hidden');
        pageError.textContent = '';
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var raw = (pageInput.value || '').trim();
        var num = parseInt(raw, 10);

        if (!raw || isNaN(num)) {
          pageError.textContent = 'الرجاء إدخال رقم الصفحة الفردية من ١ إلى ٦٠٣.';
          pageError.classList.remove('hidden');
          pageInput.focus();
          return;
        }
        if (num < 1 || num > 603) {
          pageError.textContent = 'رقم الصفحة يجب أن يكون بين ١ و ٦٠٣.';
          pageError.classList.remove('hidden');
          pageInput.focus();
          return;
        }
        if (num % 2 === 0) {
          pageError.textContent = 'الاستخارة بالصفحات الفردية فقط (مثلاً ' + (num - 1) + ' أو ' + Math.min(603, num + 1) + ').';
          pageError.classList.remove('hidden');
          pageInput.focus();
          return;
        }

        loadIst().then(function (D) {
          var en = istEntry(D, num);
          saveHistoryItem({ page: num, surah: en ? en.surah : '', ayah: '', rating: en ? en.rating : '', date: 'الآن' });
          window.location.href = '#/s/IstikharaResult?page=' + num;
        });
      });
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function Istikhara() {
  useEffect(runStitch, []);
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
          <h1 className="font-headline text-headline-md text-light-on-surface truncate" data-design-text-token={'headline-md'}>
            الاستخارة بالقرآن الكريم
          </h1>
          <div className="w-10 h-10 shrink-0" aria-hidden={'true'}>
          </div>
        </header>
        <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
          {/* Scope Pill */}
          <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-full px-gutter-md py-gutter-xs flex items-center justify-center">
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums" data-design-text-token={'label-sm'}>
              بالصفحات الفردية من ١ إلى ٦٠٣
            </span>
          </div>
          {/* Top Action Buttons: آداب الاستخارة & السجل */}
          <div className="grid grid-cols-2 gap-gutter-sm">
            <button id={'btn-etiquette'} type={'button'} aria-expanded={'false'} aria-controls={'panel-etiquette'} className="inline-flex items-center justify-center gap-gutter-xs bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface px-gutter-md py-gutter-md rounded-md border border-light-outline-variant/60 hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
              <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden={'true'}>
                menu_book
              </span>
              <span className="font-title text-title-md" data-design-text-token={'title-md'}>
                آداب الاستخارة
              </span>
            </button>
            <button id={'btn-history'} type={'button'} aria-expanded={'false'} aria-controls={'panel-history'} className="inline-flex items-center justify-center gap-gutter-xs bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface px-gutter-md py-gutter-md rounded-md border border-light-outline-variant/60 hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
              <span className="material-symbols-outlined text-title-md text-light-secondary" aria-hidden={'true'}>
                history
              </span>
              <span className="font-title text-title-md" data-design-text-token={'title-md'}>
                السجل
              </span>
            </button>
          </div>
          {/* Expandable Etiquette Panel */}
          <section id={'panel-etiquette'} aria-label={'آداب الاستخارة'} className="hidden bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
              <h2 className="font-title text-title-md text-light-primary" data-design-text-token={'title-md'}>
                آداب الاستخارة بالقرآن الكريم
              </h2>
              <button id={'close-etiquette'} type={'button'} aria-label={'إغلاق آداب الاستخارة'} className="w-8 h-8 rounded flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low/75 backdrop-blur-sm">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  close
                </span>
              </button>
            </div>
            <ol className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant list-decimal list-inside leading-relaxed">
              <li>
                اقرأ <b className="text-light-on-surface">سورة التوحيد</b> (٣ مرات).
              </li>
              <li>
                صلِّ على <b className="text-light-on-surface">محمد وآل محمد</b> (٣ مرات).
              </li>
              <li>
                قل: <b className="text-light-on-surface">أستخير الله برحمته خيرةً في عافية</b> (٣ مرات).
              </li>
              <li>
                افتح المصحف وانظر إلى الصفحة اليمنى، وأدخل رقمها.
              </li>
            </ol>
            <p className="font-quran text-body-lg text-light-on-surface text-center leading-relaxed">
              يا دليلَ المتحيرين يا الله، يا من يعلم اهدِ من لا يعلم، اهدنا الصراطَ المستقيم
            </p>
          </section>
          {/* Expandable History Panel */}
          <section id={'panel-history'} aria-label={'سجل الاستخارات السابقة'} className="hidden bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
              <h2 className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                سجل الاستخارة
              </h2>
              <div className="flex items-center gap-gutter-sm">
                <button id={'clear-history'} type={'button'} className="font-label text-label-sm text-light-error hover:underline">
                  مسح السجل
                </button>
                <button id={'close-history'} type={'button'} aria-label={'إغلاق السجل'} className="w-8 h-8 rounded flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low/75 backdrop-blur-sm">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    close
                  </span>
                </button>
              </div>
            </div>
            <div id={'history-list'} className="flex flex-col divide-y divide-light-outline-variant">
              {/* Populated by JS */}
            </div>
          </section>
          {/* Main Istikhara Input Card */}
          <section aria-label={'إدخال رقم الصفحة'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-t-4 border-t-light-primary rounded-lg p-gutter-xl flex flex-col gap-gutter-lg mt-gutter-md">
            <p className="font-title text-title-md text-light-on-surface text-center leading-relaxed" data-design-text-token={'title-md'}>
              بعد النية والدعاء، افتح المصحف وأدخل رقم الصفحة اليمنى (الفردية)
            </p>
            <form id={'istikhara-form'} className="flex flex-col gap-gutter-md" noValidate>
              <div className="flex flex-col gap-gutter-xs">
                <input id={'page-input'} name={'page'} type={'number'} inputMode={'numeric'} min={'1'} max={'603'} step={'2'} placeholder={'—'} aria-label={'رقم الصفحة الفردية'} autoComplete={'off'} className="w-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md py-gutter-lg px-gutter-md text-center font-mono text-display-lg text-light-on-surface placeholder:text-light-outline tabular-nums focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
                <p id={'page-error'} className="hidden font-label text-label-sm text-light-error text-center pt-gutter-xs" role={'alert'}>
                </p>
              </div>
              {/* COMPONENT: button-primary */}
              <button id={'submit-btn'} data-component-id={'button-primary'} data-component-type={'button'} data-component-variant={'primary'} type={'submit'} className="w-full inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md rounded border border-light-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
                <span className="font-label text-label-lg" data-design-text-token={'label-lg'}>
                  كشف النتيجة
                </span>
              </button>
            </form>
          </section>
          {/* Keyboard Helper Note */}
          <p className="font-body text-body-md text-light-on-surface-variant text-center px-gutter-md leading-relaxed" data-design-text-token={'body-md'}>
            تظهر النتيجة فور الضغط على «إدخال» في لوحة المفاتيح.
          </p>
        </main>
      </div>
    </div>
    </>
  );
}
