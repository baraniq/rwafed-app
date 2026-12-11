// @ts-nocheck
// منقول حرفيًا من الستيتش: _38\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
      function toArabicNum(n) {
        return Math.round(n).toLocaleString('en-US').replace(/\d/g, function (d) { return ARABIC_DIGITS[Number(d)]; });
      }

      var saveAnnBtn = document.getElementById('save-anniversary-btn');
      var saveAnnLabel = document.getElementById('save-anniversary-label');
      var daySel = document.getElementById('khums-day');
      var monthSel = document.getElementById('khums-month');

      saveAnnBtn.addEventListener('click', function () {
        try {
          localStorage.setItem('tarateel_khums_date', JSON.stringify({ day: daySel.value, month: monthSel.value }));
        } catch (e) {}
        saveAnnLabel.textContent = 'تم حفظ الموعد (' + daySel.options[daySel.selectedIndex].text + ' ' + monthSel.value + ')';
        setTimeout(function () { saveAnnLabel.textContent = 'اعتماد الموعد والتذكير'; }, 1800);
      });

      var addBtn = document.getElementById('add-year-btn');
      var listEl = document.getElementById('khums-records-list');
      var countEl = document.getElementById('records-count');
      var totalCount = 3;

      addBtn.addEventListener('click', function () {
        var yearText = (document.getElementById('log-year').value || '١٤٤٨ هـ').trim();
        var surplus = Math.max(0, Number(document.getElementById('log-surplus').value) || 0);
        var khums = surplus * 0.2;
        var share = khums / 2;
        var dateLabel = daySel.options[daySel.selectedIndex].text + ' ' + monthSel.value;

        var card = document.createElement('article');
        card.className = 'bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm';
        card.innerHTML =
          '<div class="flex items-center justify-between gap-gutter-sm">' +
            '<span class="font-title text-title-md text-light-on-surface">' + yearText + ' • ' + dateLabel + '</span>' +
            '<span class="px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm">مسدّد بالكامل</span>' +
          '</div>' +
          '<div class="grid grid-cols-3 gap-gutter-sm bg-light-surface-container-low rounded-md p-gutter-sm text-center">' +
            '<div class="flex flex-col"><span class="font-label text-label-sm text-light-on-surface-variant">الفائض</span><span class="font-mono text-label-lg text-light-on-surface tabular-nums">' + toArabicNum(surplus) + '</span></div>' +
            '<div class="flex flex-col"><span class="font-label text-label-sm text-light-on-surface-variant">الخمس (٢٠٪)</span><span class="font-mono text-label-lg text-light-secondary tabular-nums">' + toArabicNum(khums) + '</span></div>' +
            '<div class="flex flex-col"><span class="font-label text-label-sm text-light-on-surface-variant">كل سهم</span><span class="font-mono text-label-lg text-light-primary tabular-nums">' + toArabicNum(share) + '</span></div>' +
          '</div>';

        listEl.insertBefore(card, listEl.firstChild);
        totalCount += 1;
        countEl.textContent = toArabicNum(totalCount) + ' سنوات';
      });
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function KhumsHistory() {
  useEffect(runStitch, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 flex flex-col justify-between pb-10">
      <div>
        {/* Contextual Detail Header */}
        <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-light-outline-variant bg-light-surface/75 backdrop-blur-md sticky top-0 z-10">
          <a href={'#/s/Calculators'} aria-label={'العودة إلى الحاسبات'} className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_forward
            </span>
          </a>
          <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
            سجل السنوات الخمسية
          </h1>
          <div className="w-10 h-10 shrink-0" aria-hidden={'true'}>
          </div>
        </header>
        <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
          {/* رأس السنة الخمسية */}
          <section aria-label={'تاريخ رأس السنة الخمسية'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-t-4 border-t-light-secondary rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-surface-variant text-light-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    event
                  </span>
                </span>
                <div className="flex flex-col">
                  <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
                    رأس السنة الخمسية
                  </h2>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    موعد المحاسبة السنوية الثابت
                  </span>
                </div>
              </div>
              <span className="px-gutter-sm py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm tabular-nums shrink-0">
                متبقي ٢٨ يوماً
              </span>
            </div>
            <div className="grid grid-cols-2 gap-gutter-sm">
              <div className="flex flex-col gap-1">
                <label htmlFor={'khums-day'} className="font-label text-label-sm text-light-on-surface-variant">
                  اليوم الهجري
                </label>
                <select id={'khums-day'} className="w-full min-w-0 bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md px-gutter-sm py-2 font-mono text-label-lg text-light-on-surface tabular-nums focus:border-light-primary focus:ring-light-primary">
                  <option value={'1'}>
                    ١
                  </option>
                  <option value={'10'}>
                    ١٠
                  </option>
                  <option value={'15'}>
                    ١٥
                  </option>
                  <option value={'20'}>
                    ٢٠
                  </option>
                  <option value={'29'}>
                    ٢٩
                  </option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor={'khums-month'} className="font-label text-label-sm text-light-on-surface-variant">
                  الشهر الهجري
                </label>
                <select id={'khums-month'} className="w-full min-w-0 bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md px-gutter-sm py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary">
                  <option value={'محرم'}>
                    محرم
                  </option>
                  <option value={'جمادى الآخرة'}>
                    جمادى الآخرة
                  </option>
                  <option value={'رجب'}>
                    رجب
                  </option>
                  <option value={'شعبان'}>
                    شعبان
                  </option>
                  <option value={'رمضان'}>
                    رمضان
                  </option>
                </select>
              </div>
            </div>
            <button id={'save-anniversary-btn'} type={'button'} className="w-full bg-light-primary text-light-on-primary py-gutter-sm px-gutter-md rounded-md font-label text-label-lg flex items-center justify-center gap-gutter-xs hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                notifications_active
              </span>
              <span id={'save-anniversary-label'}>
                اعتماد الموعد والتذكير
              </span>
            </button>
          </section>
          {/* توثيق سنة جديدة */}
          <section aria-label={'توثيق سنة خمسية جديدة'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
              توثيق سنة خمسية جديدة
            </h2>
            <div className="grid grid-cols-2 gap-gutter-sm">
              <div className="flex flex-col gap-1">
                <label htmlFor={'log-year'} className="font-label text-label-sm text-light-on-surface-variant">
                  السنة الهجرية
                </label>
                <input id={'log-year'} type={'text'} defaultValue={'١٤٤٨ هـ'} className="w-full min-w-0 bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md px-gutter-sm py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary" />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor={'log-surplus'} className="font-label text-label-sm text-light-on-surface-variant">
                  صافي الفائض
                </label>
                <input id={'log-surplus'} type={'number'} min={'0'} defaultValue={'5000'} className="w-full min-w-0 bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md px-gutter-sm py-2 font-mono text-label-lg text-light-on-surface tabular-nums focus:border-light-primary focus:ring-light-primary" />
              </div>
            </div>
            <button id={'add-year-btn'} type={'button'} className="w-full bg-light-surface-container-low/75 backdrop-blur-sm text-light-primary border border-light-outline-variant/60 py-gutter-sm px-gutter-md rounded-md font-label text-label-lg flex items-center justify-center gap-gutter-xs hover:bg-light-surface-variant">
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                add_circle
              </span>
              <span>
                إضافة إلى السجل
              </span>
            </button>
          </section>
          {/* سجل السنوات السابقة */}
          <section aria-label={'سجل السنوات السابقة'} className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between px-gutter-xs">
              <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
                السنوات المسجلة
              </h2>
              <span id={'records-count'} className="font-label text-label-sm text-light-secondary tabular-nums">
                ٣ سنوات
              </span>
            </div>
            <div id={'khums-records-list'} className="flex flex-col gap-gutter-sm">
              <article className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-title text-title-md text-light-on-surface">
                    ١٤٤٧ هـ • ١٥ رجب
                  </span>
                  <span className="px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm">
                    مسدّد بالكامل
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-gutter-sm bg-light-surface-container-low/75 backdrop-blur-sm rounded-md p-gutter-sm text-center">
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      الفائض
                    </span>
                    <span className="font-mono text-label-lg text-light-on-surface tabular-nums">
                      ٥,٠٠٠
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      الخمس (٢٠٪)
                    </span>
                    <span className="font-mono text-label-lg text-light-secondary tabular-nums">
                      ١,٠٠٠
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      كل سهم
                    </span>
                    <span className="font-mono text-label-lg text-light-primary tabular-nums">
                      ٥٠٠
                    </span>
                  </div>
                </div>
              </article>
              <article className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-title text-title-md text-light-on-surface">
                    ١٤٤٦ هـ • ١٥ رجب
                  </span>
                  <span className="px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm">
                    مسدّد بالكامل
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-gutter-sm bg-light-surface-container-low/75 backdrop-blur-sm rounded-md p-gutter-sm text-center">
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      الفائض
                    </span>
                    <span className="font-mono text-label-lg text-light-on-surface tabular-nums">
                      ٤,٢٠٠
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      الخمس (٢٠٪)
                    </span>
                    <span className="font-mono text-label-lg text-light-secondary tabular-nums">
                      ٨٤٠
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      كل سهم
                    </span>
                    <span className="font-mono text-label-lg text-light-primary tabular-nums">
                      ٤٢٠
                    </span>
                  </div>
                </div>
              </article>
              <article className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-title text-title-md text-light-on-surface">
                    ١٤٤٥ هـ • ١٥ رجب
                  </span>
                  <span className="px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm">
                    مسدّد بالكامل
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-gutter-sm bg-light-surface-container-low/75 backdrop-blur-sm rounded-md p-gutter-sm text-center">
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      الفائض
                    </span>
                    <span className="font-mono text-label-lg text-light-on-surface tabular-nums">
                      ٣,٦٠٠
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      الخمس (٢٠٪)
                    </span>
                    <span className="font-mono text-label-lg text-light-secondary tabular-nums">
                      ٧٢٠
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      كل سهم
                    </span>
                    <span className="font-mono text-label-lg text-light-primary tabular-nums">
                      ٣٦٠
                    </span>
                  </div>
                </div>
              </article>
            </div>
          </section>
        </main>
      </div>
    </div>
    </>
  );
}
