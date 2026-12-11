// @ts-nocheck
// منقول حرفيًا من الستيتش: _59\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { prayerPrefs } from '../../lib/store';
import { prayerTimes, fmt } from '../../lib/prayer';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var p0 = prayerPrefs.get(), selMethod = p0.method, selSys = p0.system === 5 ? 'five' : 'three';
      function T(k) { return fmt(prayerTimes(new Date(), false, selMethod)[k]); }
      function threeRowsHtml() { return (
        '<div class="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">' +
        '  <span class="font-title text-title-md text-light-on-surface">صلاة الفجر</span>' +
        '  <span class="font-mono text-mono-sm text-light-primary tabular-nums" dir="ltr">' + T('fajr') + '</span>' +
        '</div>' +
        '<div class="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">' +
        '  <span class="font-title text-title-md text-light-on-surface">صلاة الظهرين (الظهر والعصر)</span>' +
        '  <span class="font-mono text-mono-sm text-light-primary tabular-nums" dir="ltr">' + T('dhuhr') + '</span>' +
        '</div>' +
        '<div class="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">' +
        '  <span class="font-title text-title-md text-light-on-surface">صلاة العشاءين (المغرب والعشاء)</span>' +
        '  <span class="font-mono text-mono-sm text-light-primary tabular-nums" dir="ltr">' + T('maghrib') + '</span>' +
        '</div>'); }
      function fiveRowsHtml() { return (
        '<div class="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">' +
        '  <span class="font-title text-title-md text-light-on-surface">صلاة الفجر</span>' +
        '  <span class="font-mono text-mono-sm text-light-primary tabular-nums" dir="ltr">' + T('fajr') + '</span>' +
        '</div>' +
        '<div class="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">' +
        '  <span class="font-title text-title-md text-light-on-surface">صلاة الظهر</span>' +
        '  <span class="font-mono text-mono-sm text-light-primary tabular-nums" dir="ltr">' + T('dhuhr') + '</span>' +
        '</div>' +
        '<div class="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">' +
        '  <span class="font-title text-title-md text-light-on-surface">صلاة العصر</span>' +
        '  <span class="font-mono text-mono-sm text-light-primary tabular-nums" dir="ltr">' + T('asr') + '</span>' +
        '</div>' +
        '<div class="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">' +
        '  <span class="font-title text-title-md text-light-on-surface">صلاة المغرب</span>' +
        '  <span class="font-mono text-mono-sm text-light-primary tabular-nums" dir="ltr">' + T('maghrib') + '</span>' +
        '</div>' +
        '<div class="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">' +
        '  <span class="font-title text-title-md text-light-on-surface">صلاة العشاء</span>' +
        '  <span class="font-mono text-mono-sm text-light-primary tabular-nums" dir="ltr">' + T('isha') + '</span>' +
        '</div>'); }
      var systemCards = document.querySelectorAll('.system-card');
      systemCards.forEach(function (card) {
        card.addEventListener('click', function () {
          var sys = card.getAttribute('data-system');
          selSys = sys;
          systemCards.forEach(function (c) {
            var active = c === card;
            c.setAttribute('aria-checked', active ? 'true' : 'false');
            c.className = active
              ? 'system-card w-full text-right rounded-md bg-light-surface-container-lowest border-2 border-light-primary p-gutter-md flex flex-col gap-gutter-sm transition-colors duration-state-change'
              : 'system-card w-full text-right rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm hover:bg-light-surface-container-low transition-colors duration-state-change';
            var title = c.querySelector('.sys-title');
            var check = c.querySelector('.sys-check');
            if (title) {
              title.classList.toggle('text-light-primary', active);
              title.classList.toggle('text-light-on-surface', !active);
            }
            if (check) check.classList.toggle('hidden', !active);
          });

          var pill = document.getElementById('system-pill');
          var previewTitle = document.getElementById('preview-system-title');
          var previewRows = document.getElementById('schedule-preview-rows');
          if (sys === 'five') {
            if (pill) pill.textContent = 'خمسة أوقات';
            if (previewTitle) previewTitle.textContent = 'نظام الخمسة أوقات (المنفصلة)';
            if (previewRows) previewRows.innerHTML = fiveRowsHtml();
          } else {
            if (pill) pill.textContent = 'ثلاثة أوقات';
            if (previewTitle) previewTitle.textContent = 'نظام الثلاثة أوقات (المشهور)';
            if (previewRows) previewRows.innerHTML = threeRowsHtml();
          }
        });
      });

      var methodOptions = document.querySelectorAll('.method-option');
      methodOptions.forEach(function (opt) {
        opt.addEventListener('click', function () {
          selMethod = opt.getAttribute('data-method');
          var pr = document.getElementById('schedule-preview-rows');
          if (pr) pr.innerHTML = selSys === 'five' ? fiveRowsHtml() : threeRowsHtml();
          methodOptions.forEach(function (o) {
            var active = o === opt;
            o.setAttribute('aria-checked', active ? 'true' : 'false');
            o.classList.toggle('bg-light-surface-container-low', active);
            var title = o.querySelector('.method-title');
            var check = o.querySelector('.method-check');
            if (title) {
              title.classList.toggle('text-light-primary', active);
              title.classList.toggle('text-light-on-surface', !active);
            }
            if (check) check.classList.toggle('hidden', !active);
          });
        });
      });

      var mo = document.querySelector('.method-option[data-method="' + selMethod + '"]'); if (mo) mo.click();
      var sc = document.querySelector('.system-card[data-system="' + selSys + '"]'); if (sc) sc.click();
      var saveBtn = document.getElementById('save-system-btn');
      var saveLabel = document.getElementById('save-system-label');
      if (saveBtn && saveLabel) {
        saveBtn.addEventListener('click', function () {
          prayerPrefs.set({ method: selMethod, system: selSys === 'five' ? 5 : 3 });
          saveLabel.textContent = 'تم حفظ نظام أوقات الصلاة';
          setTimeout(function () {
            saveLabel.textContent = 'حفظ نظام أوقات الصلاة';
          }, 2200);
        });
      }
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function PrayerTimesSystem() {
  useEffect(runStitch, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 flex flex-col pb-gutter-xl overflow-x-hidden">
      {/* Contextual Detail Header */}
      <header className="sticky top-0 z-20 px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-light-outline-variant bg-light-surface/75 backdrop-blur-md">
        <div className="flex items-center gap-gutter-sm min-w-0">
          {/* COMPONENT: button-icon */}
          <a href={'#/settings'} data-component-id={'button-icon'} data-component-type={'button'} data-component-variant={'icon'} aria-label={'العودة إلى الإعدادات'} className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_forward
            </span>
          </a>
          <div className="flex flex-col min-w-0">
            <span className="font-label text-label-sm text-light-secondary" data-design-text-token={'label-sm'}>
              الإعدادات · المواقيت والقبلة
            </span>
            <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
              نظام أوقات الصلاة
            </h1>
          </div>
        </div>
        <span id={'system-pill'} className="inline-flex items-center rounded-full px-gutter-md py-gutter-xs bg-light-surface-variant text-light-primary border border-light-outline-variant font-label text-label-sm shrink-0" data-design-text-token={'label-sm'}>
          ثلاثة أوقات
        </span>
      </header>
      <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-xl">
        {/* Live Schedule Preview */}
        <section aria-label={'معاينة جدول المواقيت'} className="rounded-lg bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <div className="flex flex-col min-w-0">
              <span className="font-label text-label-sm text-light-secondary" data-design-text-token={'label-sm'}>
                معاينة جدول اليوم · النجف الأشرف
              </span>
              <p id={'preview-system-title'} className="font-headline text-headline-md text-light-primary" data-design-text-token={'headline-md'}>
                نظام الثلاثة أوقات (المشهور)
              </p>
            </div>
            <span className="material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden={'true'}>
              schedule
            </span>
          </div>
          <div id={'schedule-preview-rows'} className="rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 divide-y divide-light-outline-variant">
            <div className="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
              <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                صلاة الفجر
              </span>
              <span className="font-mono text-mono-sm text-light-primary tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                05:14 ص
              </span>
            </div>
            <div className="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
              <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                صلاة الظهرين (الظهر والعصر)
              </span>
              <span className="font-mono text-mono-sm text-light-primary tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                11:55 ص
              </span>
            </div>
            <div className="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
              <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                صلاة العشاءين (المغرب والعشاء)
              </span>
              <span className="font-mono text-mono-sm text-light-primary tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                05:12 م
              </span>
            </div>
          </div>
        </section>
        {/* System Selection (3 vs 5) */}
        <section aria-label={'اختيار نظام الأوقات'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            توزيع أوقات الصلاة
          </h2>
          <div id={'prayer-system-group'} className="flex flex-col gap-gutter-md" role={'radiogroup'} aria-label={'نظام أوقات الصلاة'}>
            <button type={'button'} data-system={'three'} aria-checked={'true'} className="system-card w-full text-right rounded-md bg-light-surface-container-lowest/75 backdrop-blur-md border-2 border-light-primary p-gutter-md flex flex-col gap-gutter-sm transition-colors duration-state-change">
              <div className="flex items-center justify-between gap-gutter-md w-full">
                <div className="flex items-center gap-gutter-xs min-w-0">
                  <span className="sys-title font-title text-title-md text-light-primary" data-design-text-token={'title-md'}>
                    نظام الثلاثة أوقات
                  </span>
                  <span className="rounded-full px-gutter-sm py-gutter-xs bg-light-surface-variant text-light-primary font-label text-label-sm" data-design-text-token={'label-sm'}>
                    الإمامية
                  </span>
                </div>
                <span className="sys-check material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden={'true'}>
                  check_circle
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                يعتمد دخول وقت الظهرين معاً عند الزوال، والعشاءين عند سقوط الحمرة المشرقية، مع ٣ تنبيهات أذان يومية وإمكانية الجمع أو التفريق في الأداء.
              </p>
            </button>
            <button type={'button'} data-system={'five'} aria-checked={'false'} className="system-card w-full text-right rounded-md bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 p-gutter-md flex flex-col gap-gutter-sm hover:bg-light-surface-container-low transition-colors duration-state-change">
              <div className="flex items-center justify-between gap-gutter-md w-full">
                <span className="sys-title font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  نظام الخمسة أوقات المنفصلة
                </span>
                <span className="sys-check material-symbols-outlined text-light-primary text-title-md shrink-0 hidden" aria-hidden={'true'}>
                  check_circle
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                يعرض وقت الفضيلة المستقل لكل صلاة (الفجر، الظهر، العصر، المغرب، العشاء) مع تنبيه أذان ومتابعة مستقلة لكل صلاة على حدة.
              </p>
            </button>
          </div>
        </section>
        {/* Astronomical Calculation Method */}
        <section aria-label={'طريقة الحساب الفلكي'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            طريقة الحساب الفلكي
          </h2>
          <div id={'calc-method-group'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md divide-y divide-light-outline-variant" role={'radiogroup'} aria-label={'طريقة الحساب الفلكي'}>
            <button type={'button'} data-method={'qom'} aria-checked={'true'} className="method-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md bg-light-surface-container-low/75 backdrop-blur-sm hover:bg-light-surface-container transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="method-title font-title text-title-md text-light-primary" data-design-text-token={'title-md'}>
                  معهد اللواء — قم المقدسة
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant tabular-nums" data-design-text-token={'body-md'}>
                  الفجر ١٦° · المغرب ٤° · العشاء ١٤°
                </span>
              </div>
              <span className="method-check material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
            <button type={'button'} data-method={'tehran'} aria-checked={'false'} className="method-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="method-title font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  مؤسسة الجيوفيزياء — طهران
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant tabular-nums" data-design-text-token={'body-md'}>
                  الفجر ١٧.٧° · المغرب ٤.٥° · العشاء ١٤°
                </span>
              </div>
              <span className="method-check material-symbols-outlined text-light-primary text-title-md shrink-0 hidden" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
            <button type={'button'} data-method={'karachi'} aria-checked={'false'} className="method-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="method-title font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  جامعة العلوم الإسلامية — كراتشي
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant tabular-nums" data-design-text-token={'body-md'}>
                  الفجر ١٨° · العشاء ١٨°
                </span>
              </div>
              <span className="method-check material-symbols-outlined text-light-primary text-title-md shrink-0 hidden" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
            <button type={'button'} data-method={'ummalqura'} aria-checked={'false'} className="method-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="method-title font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  تقويم أم القرى — مكة المكرمة
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant tabular-nums" data-design-text-token={'body-md'}>
                  الفجر ١٨.٥° · العشاء ٩٠ دقيقة بعد المغرب
                </span>
              </div>
              <span className="method-check material-symbols-outlined text-light-primary text-title-md shrink-0 hidden" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
          </div>
        </section>
        {/* Related Fine-tuning Link */}
        <a href={'#/s/AdjustPrayerTimes'} className="rounded-md bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low transition-colors duration-state-change">
          <div className="flex flex-col min-w-0 flex-1">
            <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
              تعديل أوقات الصلاة بالدقائق
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
              تقديم أو تأخير يدوي لمطابقة أذان بلدك
            </span>
          </div>
          <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
            chevron_left
          </span>
        </a>
        {/* Save Button */}
        <div className="pt-gutter-xs">
          <button type={'button'} id={'save-system-btn'} className="w-full inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-lg py-gutter-md bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              check_circle
            </span>
            <span id={'save-system-label'} className="font-label text-label-lg" data-design-text-token={'label-lg'}>
              حفظ نظام أوقات الصلاة
            </span>
          </button>
        </div>
      </main>
    </div>
    </>
  );
}
