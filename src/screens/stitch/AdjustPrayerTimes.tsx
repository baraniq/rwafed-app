// @ts-nocheck
// منقول حرفيًا من الستيتش: _53\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { prayerPrefs } from '../../lib/store';
import { prayerTimes } from '../../lib/prayer';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      function toArabicDigits(val) {
        return String(val).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; });
      }

      function formatTime(totalMins) {
        var mins = ((totalMins % 1440) + 1440) % 1440;
        var h24 = Math.floor(mins / 60);
        var m = mins % 60;
        var period = h24 < 12 ? 'ص' : 'م';
        var h12 = h24 % 12 || 12;
        var hh = (h12 < 10 ? '0' : '') + h12;
        var mm = (m < 10 ? '0' : '') + m;
        return 'المعدّل ' + toArabicDigits(hh + ':' + mm) + ' ' + period;
      }

      function renderRow(row) {
        var base = parseInt(row.getAttribute('data-base-minutes') || '0', 10);
        var offset = parseInt(row.getAttribute('data-offset') || '0', 10);
        var offsetEl = row.querySelector('.offset-label');
        var adjEl = row.querySelector('.adjusted-time');
        if (offsetEl) {
          var prefix = offset > 0 ? '+' : (offset < 0 ? '-' : '');
          offsetEl.textContent = prefix + toArabicDigits(Math.abs(offset)) + ' د';
          offsetEl.classList.toggle('text-light-secondary', offset !== 0);
          offsetEl.classList.toggle('text-light-on-surface', offset === 0);
        }
        if (adjEl) {
          adjEl.textContent = formatTime(base + offset);
        }
      }

      document.querySelectorAll('.prayer-row').forEach(function (row) {
        var minusBtn = row.querySelector('.step-minus');
        var plusBtn = row.querySelector('.step-plus');
        if (minusBtn) {
          minusBtn.addEventListener('click', function () {
            var cur = parseInt(row.getAttribute('data-offset') || '0', 10);
            if (cur > -30) {
              row.setAttribute('data-offset', String(cur - 1));
              renderRow(row);
            }
          });
        }
        if (plusBtn) {
          plusBtn.addEventListener('click', function () {
            var cur = parseInt(row.getAttribute('data-offset') || '0', 10);
            if (cur < 30) {
              row.setAttribute('data-offset', String(cur + 1));
              renderRow(row);
            }
          });
        }
      });

      var KEYS = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
      var raw = prayerTimes(new Date(), true), adj = prayerPrefs.get().adjust || {};
      document.querySelectorAll('.prayer-row').forEach(function (row, i) {
        var k = KEYS[i], d = raw[k]; if (!d) return;
        var base = d.getHours() * 60 + d.getMinutes();
        row.setAttribute('data-base-minutes', String(base));
        row.setAttribute('data-offset', String(adj[k] || 0));
        var orig = row.querySelector('.font-mono:not(.adjusted-time)');
        if (orig) orig.textContent = formatTime(base).replace('المعدّل', 'الأصلي');
        renderRow(row);
      });
      var resetBtn = document.getElementById('reset-offsets-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          document.querySelectorAll('.prayer-row').forEach(function (row) {
            row.setAttribute('data-offset', '0');
            renderRow(row);
          });
        });
      }

      var saveBtn = document.getElementById('save-adjustments-btn');
      var saveLbl = document.getElementById('save-adjustments-label');
      if (saveBtn && saveLbl) {
        saveBtn.addEventListener('click', function () {
          var next = {};
          document.querySelectorAll('.prayer-row').forEach(function (row, i) { var v = parseInt(row.getAttribute('data-offset') || '0', 10); if (v) next[KEYS[i]] = v; });
          prayerPrefs.set({ adjust: next });
          saveLbl.textContent = 'تم حفظ تعديلات الأوقات';
          setTimeout(function () {
            saveLbl.textContent = 'حفظ تعديلات الأوقات';
          }, 2000);
        });
      }
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function AdjustPrayerTimes() {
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
              تعديل أوقات الصلاة
            </h1>
          </div>
        </div>
        <button type={'button'} id={'reset-offsets-btn'} className="inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-gutter-xs bg-light-surface-container-low/75 backdrop-blur-sm text-light-primary border border-light-outline-variant/60 hover:bg-light-surface-container transition-colors duration-state-change shrink-0">
          <span className="material-symbols-outlined text-label-lg" aria-hidden={'true'}>
            restart_alt
          </span>
          <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
            إعادة ضبط
          </span>
        </button>
      </header>
      <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-xl">
        {/* Location & Method Context Card */}
        <section aria-label={'بيانات الحساب والموقع'} className="rounded-md bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 p-gutter-md flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md min-w-0">
            <span className="w-10 h-10 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                location_on
              </span>
            </span>
            <div className="flex flex-col min-w-0">
              <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                {prayerPrefs.get().city}
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                حساب المواقيت وفق المذهب الجعفري
              </span>
            </div>
          </div>
          <span className="font-label text-label-sm text-light-secondary bg-light-surface-container-low/75 backdrop-blur-sm px-gutter-sm py-gutter-xs rounded border border-light-outline-variant/60 shrink-0" data-design-text-token={'label-sm'}>
            ±٣٠ د
          </span>
        </section>
        {/* Prayer Times Minute Steppers */}
        <section aria-label={'تعديل الدقائق لكل صلاة'} className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between px-gutter-xs">
            <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
              تقديم أو تأخير الأوقات
            </h2>
            <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
              بالدقائق
            </span>
          </div>
          <div className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md divide-y divide-light-outline-variant">
            {/* الفجر */}
            <div className="prayer-row p-gutter-md flex items-center justify-between gap-gutter-md" data-base-minutes={'292'} data-offset={'0'}>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  صلاة الفجر
                </span>
                <div className="flex flex-wrap items-center gap-x-gutter-sm gap-y-0.5">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token={'mono-sm'}>
                    الأصلي ٠٤:٥٢ ص
                  </span>
                  <span className="adjusted-time font-mono text-mono-sm text-light-primary tabular-nums" data-design-text-token={'mono-sm'}>
                    المعدّل ٠٤:٥٢ ص
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-gutter-xs shrink-0">
                <button type={'button'} className="step-minus w-9 h-9 rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface flex items-center justify-center hover:bg-light-surface-container transition-colors duration-state-change" aria-label={'إنقاص دقيقة لصلاة الفجر'}>
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    remove
                  </span>
                </button>
                <span className="offset-label w-12 text-center font-mono text-mono-sm text-light-on-surface tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                  ٠ د
                </span>
                <button type={'button'} className="step-plus w-9 h-9 rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface flex items-center justify-center hover:bg-light-surface-container transition-colors duration-state-change" aria-label={'زيادة دقيقة لصلاة الفجر'}>
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    add
                  </span>
                </button>
              </div>
            </div>
            {/* الشروق */}
            <div className="prayer-row p-gutter-md flex items-center justify-between gap-gutter-md" data-base-minutes={'384'} data-offset={'0'}>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  الشروق
                </span>
                <div className="flex flex-wrap items-center gap-x-gutter-sm gap-y-0.5">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token={'mono-sm'}>
                    الأصلي ٠٦:٢٤ ص
                  </span>
                  <span className="adjusted-time font-mono text-mono-sm text-light-primary tabular-nums" data-design-text-token={'mono-sm'}>
                    المعدّل ٠٦:٢٤ ص
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-gutter-xs shrink-0">
                <button type={'button'} className="step-minus w-9 h-9 rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface flex items-center justify-center hover:bg-light-surface-container transition-colors duration-state-change" aria-label={'إنقاص دقيقة للشروق'}>
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    remove
                  </span>
                </button>
                <span className="offset-label w-12 text-center font-mono text-mono-sm text-light-on-surface tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                  ٠ د
                </span>
                <button type={'button'} className="step-plus w-9 h-9 rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface flex items-center justify-center hover:bg-light-surface-container transition-colors duration-state-change" aria-label={'زيادة دقيقة للشروق'}>
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    add
                  </span>
                </button>
              </div>
            </div>
            {/* الظهر */}
            <div className="prayer-row p-gutter-md flex items-center justify-between gap-gutter-md" data-base-minutes={'722'} data-offset={'2'}>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  صلاة الظهر
                </span>
                <div className="flex flex-wrap items-center gap-x-gutter-sm gap-y-0.5">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token={'mono-sm'}>
                    الأصلي ١٢:٠٢ م
                  </span>
                  <span className="adjusted-time font-mono text-mono-sm text-light-primary tabular-nums" data-design-text-token={'mono-sm'}>
                    المعدّل ١٢:٠٤ م
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-gutter-xs shrink-0">
                <button type={'button'} className="step-minus w-9 h-9 rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface flex items-center justify-center hover:bg-light-surface-container transition-colors duration-state-change" aria-label={'إنقاص دقيقة لصلاة الظهر'}>
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    remove
                  </span>
                </button>
                <span className="offset-label w-12 text-center font-mono text-mono-sm text-light-secondary tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                  +٢ د
                </span>
                <button type={'button'} className="step-plus w-9 h-9 rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface flex items-center justify-center hover:bg-light-surface-container transition-colors duration-state-change" aria-label={'زيادة دقيقة لصلاة الظهر'}>
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    add
                  </span>
                </button>
              </div>
            </div>
            {/* العصر */}
            <div className="prayer-row p-gutter-md flex items-center justify-between gap-gutter-md" data-base-minutes={'905'} data-offset={'0'}>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  صلاة العصر
                </span>
                <div className="flex flex-wrap items-center gap-x-gutter-sm gap-y-0.5">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token={'mono-sm'}>
                    الأصلي ٠٣:٠٥ م
                  </span>
                  <span className="adjusted-time font-mono text-mono-sm text-light-primary tabular-nums" data-design-text-token={'mono-sm'}>
                    المعدّل ٠٣:٠٥ م
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-gutter-xs shrink-0">
                <button type={'button'} className="step-minus w-9 h-9 rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface flex items-center justify-center hover:bg-light-surface-container transition-colors duration-state-change" aria-label={'إنقاص دقيقة لصلاة العصر'}>
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    remove
                  </span>
                </button>
                <span className="offset-label w-12 text-center font-mono text-mono-sm text-light-on-surface tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                  ٠ د
                </span>
                <button type={'button'} className="step-plus w-9 h-9 rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface flex items-center justify-center hover:bg-light-surface-container transition-colors duration-state-change" aria-label={'زيادة دقيقة لصلاة العصر'}>
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    add
                  </span>
                </button>
              </div>
            </div>
            {/* المغرب */}
            <div className="prayer-row p-gutter-md flex items-center justify-between gap-gutter-md" data-base-minutes={'1046'} data-offset={'1'}>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  صلاة المغرب
                </span>
                <div className="flex flex-wrap items-center gap-x-gutter-sm gap-y-0.5">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token={'mono-sm'}>
                    الأصلي ٠٥:٢٦ م
                  </span>
                  <span className="adjusted-time font-mono text-mono-sm text-light-primary tabular-nums" data-design-text-token={'mono-sm'}>
                    المعدّل ٠٥:٢٧ م
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-gutter-xs shrink-0">
                <button type={'button'} className="step-minus w-9 h-9 rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface flex items-center justify-center hover:bg-light-surface-container transition-colors duration-state-change" aria-label={'إنقاص دقيقة لصلاة المغرب'}>
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    remove
                  </span>
                </button>
                <span className="offset-label w-12 text-center font-mono text-mono-sm text-light-secondary tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                  +١ د
                </span>
                <button type={'button'} className="step-plus w-9 h-9 rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface flex items-center justify-center hover:bg-light-surface-container transition-colors duration-state-change" aria-label={'زيادة دقيقة لصلاة المغرب'}>
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    add
                  </span>
                </button>
              </div>
            </div>
            {/* العشاء */}
            <div className="prayer-row p-gutter-md flex items-center justify-between gap-gutter-md" data-base-minutes={'1118'} data-offset={'0'}>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  صلاة العشاء
                </span>
                <div className="flex flex-wrap items-center gap-x-gutter-sm gap-y-0.5">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" data-design-text-token={'mono-sm'}>
                    الأصلي ٠٦:٣٨ م
                  </span>
                  <span className="adjusted-time font-mono text-mono-sm text-light-primary tabular-nums" data-design-text-token={'mono-sm'}>
                    المعدّل ٠٦:٣٨ م
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-gutter-xs shrink-0">
                <button type={'button'} className="step-minus w-9 h-9 rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface flex items-center justify-center hover:bg-light-surface-container transition-colors duration-state-change" aria-label={'إنقاص دقيقة لصلاة العشاء'}>
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    remove
                  </span>
                </button>
                <span className="offset-label w-12 text-center font-mono text-mono-sm text-light-on-surface tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                  ٠ د
                </span>
                <button type={'button'} className="step-plus w-9 h-9 rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface flex items-center justify-center hover:bg-light-surface-container transition-colors duration-state-change" aria-label={'زيادة دقيقة لصلاة العشاء'}>
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    add
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>
        {/* Save Button */}
        <div className="pt-gutter-xs">
          <button type={'button'} id={'save-adjustments-btn'} className="w-full inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-lg py-gutter-md bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              check_circle
            </span>
            <span id={'save-adjustments-label'} className="font-label text-label-lg" data-design-text-token={'label-lg'}>
              حفظ تعديلات الأوقات
            </span>
          </button>
        </div>
      </main>
    </div>
    </>
  );
}
