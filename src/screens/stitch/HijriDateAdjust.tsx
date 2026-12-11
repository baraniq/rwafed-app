// @ts-nocheck
// منقول حرفيًا من الستيتش: _55\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { settings } from '../../lib/store';
import { hijri } from '../../lib/hijri';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var offset = settings.get().hijriOffset || 0;

      function toArabicDigits(val) {
        return String(val).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; });
      }

      function formatOffset(val) {
        if (val > 0) return '+' + toArabicDigits(val);
        if (val < 0) return '-' + toArabicDigits(Math.abs(val));
        return '٠';
      }

      function render() {
        var hd = hijri(offset);
        var pill = document.getElementById('offset-pill');
        var stepVal = document.getElementById('hijri-stepper-val');
        var dateText = document.getElementById('adjusted-hijri-text');
        var summary = document.getElementById('offset-summary-label');
        var formatted = formatOffset(offset);

        if (pill) pill.textContent = formatted;
        if (stepVal) stepVal.textContent = formatted;
        if (dateText) dateText.textContent = hd.day + ' ' + hd.month + ' ' + hd.year + ' هـ';
        if (summary) {
          if (offset === 0) summary.textContent = 'مطابق للتقويم الفلكي (٠)';
          else if (offset > 0) summary.textContent = 'تقديم بمقدار ' + toArabicDigits(offset) + ' يوم (' + formatted + ')';
          else summary.textContent = 'تأخير بمقدار ' + toArabicDigits(Math.abs(offset)) + ' يوم (' + formatted + ')';
        }

        document.querySelectorAll('#hijri-presets button').forEach(function (btn) {
          var v = parseInt(btn.getAttribute('data-offset') || '0', 10);
          var active = v === offset;
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
          btn.classList.toggle('bg-light-primary', active);
          btn.classList.toggle('border-light-primary', active);
          btn.classList.toggle('text-light-on-primary', active);
          btn.classList.toggle('bg-light-surface-container-low', !active);
          btn.classList.toggle('border-light-outline-variant', !active);
          btn.classList.toggle('text-light-on-surface', !active);
        });
      }

      render();
      var minusBtn = document.getElementById('hijri-minus-btn');
      var plusBtn = document.getElementById('hijri-plus-btn');
      if (minusBtn) {
        minusBtn.addEventListener('click', function () {
          if (offset > -3) { offset -= 1; render(); }
        });
      }
      if (plusBtn) {
        plusBtn.addEventListener('click', function () {
          if (offset < 3) { offset += 1; render(); }
        });
      }

      document.querySelectorAll('#hijri-presets button').forEach(function (btn) {
        btn.addEventListener('click', function () {
          offset = parseInt(btn.getAttribute('data-offset') || '0', 10);
          render();
        });
      });

      var methodGroup = document.getElementById('hilal-method-group');
      if (methodGroup) {
        var methodBtns = methodGroup.querySelectorAll('button');
        methodBtns.forEach(function (btn) {
          btn.addEventListener('click', function () {
            methodBtns.forEach(function (b) {
              b.setAttribute('aria-checked', 'false');
              b.classList.remove('bg-light-surface-container-low');
              var title = b.querySelector('span.font-title');
              var icon = b.querySelector('span.material-symbols-outlined');
              if (title) { title.classList.remove('text-light-primary'); title.classList.add('text-light-on-surface'); }
              if (icon) icon.classList.add('hidden');
            });
            btn.setAttribute('aria-checked', 'true');
            btn.classList.add('bg-light-surface-container-low');
            var selTitle = btn.querySelector('span.font-title');
            var selIcon = btn.querySelector('span.material-symbols-outlined');
            if (selTitle) { selTitle.classList.remove('text-light-on-surface'); selTitle.classList.add('text-light-primary'); }
            if (selIcon) selIcon.classList.remove('hidden');
            if (btn.getAttribute('data-method') === 'astro') {
              offset = 0;
              render();
            }
          });
        });
      }

      var saveBtn = document.getElementById('save-hijri-btn');
      var saveLbl = document.getElementById('save-hijri-label');
      if (saveBtn && saveLbl) {
        saveBtn.addEventListener('click', function () {
          settings.set({ hijriOffset: offset });
          saveLbl.textContent = 'تم حفظ تعديل التاريخ الهجري';
          setTimeout(function () {
            saveLbl.textContent = 'حفظ تعديل التاريخ الهجري';
          }, 2000);
        });
      }
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function HijriDateAdjust() {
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
              الإعدادات · التقويم الهجري
            </span>
            <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
              تعديل التاريخ الهجري
            </h1>
          </div>
        </div>
        <span id={'offset-pill'} className="inline-flex items-center rounded-full px-gutter-md py-gutter-xs bg-light-surface-variant text-light-primary border border-light-outline-variant font-mono text-mono-sm tabular-nums shrink-0" dir={'ltr'} data-design-text-token={'mono-sm'}>
          +٢
        </span>
      </header>
      <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-xl">
        {/* Live Hijri Date Preview Card */}
        <section aria-label={'معاينة التاريخ الهجري'} className="rounded-lg bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm text-light-secondary" data-design-text-token={'label-sm'}>
              التاريخ المعروض في التطبيق
            </span>
            <span className="material-symbols-outlined text-light-primary text-title-md" aria-hidden={'true'}>
              calendar_month
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <p id={'adjusted-hijri-text'} className="font-headline text-headline-lg text-light-primary tabular-nums" data-design-text-token={'headline-lg'}>
              ١٧ جمادى الآخرة ١٤٤٨ هـ
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant tabular-nums" data-design-text-token={'body-md'}>
              الأربعاء ٩ ديسمبر ٢٠٢٦ م · التاريخ الفلكي الأساسي: ١٥ جمادى الآخرة
            </p>
          </div>
          <div className="rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm text-light-on-surface" data-design-text-token={'label-sm'}>
              مقدار التعديل الحالي
            </span>
            <span id={'offset-summary-label'} className="font-label text-label-sm text-light-secondary tabular-nums" data-design-text-token={'label-sm'}>
              تقديم بمقدار يومين (+٢)
            </span>
          </div>
        </section>
        {/* Day Offset Stepper & Quick Presets */}
        <section aria-label={'ضبط عدد الأيام'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            تعديل بالأيام
          </h2>
          <div className="rounded-md bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md">
              <button type={'button'} id={'hijri-minus-btn'} className="w-12 h-12 rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface flex items-center justify-center hover:bg-light-surface-container transition-colors duration-state-change" aria-label={'تأخير يوم واحد'}>
                <span className="material-symbols-outlined text-headline-md" aria-hidden={'true'}>
                  remove
                </span>
              </button>
              <div className="flex flex-col items-center">
                <span id={'hijri-stepper-val'} className="font-headline text-headline-lg text-light-on-surface tabular-nums" dir={'ltr'} data-design-text-token={'headline-lg'}>
                  +٢
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token={'label-sm'}>
                  يوم
                </span>
              </div>
              <button type={'button'} id={'hijri-plus-btn'} className="w-12 h-12 rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface flex items-center justify-center hover:bg-light-surface-container transition-colors duration-state-change" aria-label={'تقديم يوم واحد'}>
                <span className="material-symbols-outlined text-headline-md" aria-hidden={'true'}>
                  add
                </span>
              </button>
            </div>
            <div id={'hijri-presets'} className="grid grid-cols-7 gap-gutter-xs" role={'group'} aria-label={'اختيار سريع لعدد الأيام'}>
              <button type={'button'} data-offset={'-3'} aria-pressed={'false'} className="py-gutter-sm rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-mono text-mono-sm text-light-on-surface tabular-nums hover:bg-light-surface-container transition-colors duration-state-change" dir={'ltr'}>
                -٣
              </button>
              <button type={'button'} data-offset={'-2'} aria-pressed={'false'} className="py-gutter-sm rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-mono text-mono-sm text-light-on-surface tabular-nums hover:bg-light-surface-container transition-colors duration-state-change" dir={'ltr'}>
                -٢
              </button>
              <button type={'button'} data-offset={'-1'} aria-pressed={'false'} className="py-gutter-sm rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-mono text-mono-sm text-light-on-surface tabular-nums hover:bg-light-surface-container transition-colors duration-state-change" dir={'ltr'}>
                -١
              </button>
              <button type={'button'} data-offset={'0'} aria-pressed={'false'} className="py-gutter-sm rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-mono text-mono-sm text-light-on-surface tabular-nums hover:bg-light-surface-container transition-colors duration-state-change" dir={'ltr'}>
                ٠
              </button>
              <button type={'button'} data-offset={'1'} aria-pressed={'false'} className="py-gutter-sm rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-mono text-mono-sm text-light-on-surface tabular-nums hover:bg-light-surface-container transition-colors duration-state-change" dir={'ltr'}>
                +١
              </button>
              <button type={'button'} data-offset={'2'} aria-pressed={'true'} className="py-gutter-sm rounded bg-light-primary border border-light-primary font-mono text-mono-sm text-light-on-primary tabular-nums transition-colors duration-state-change" dir={'ltr'}>
                +٢
              </button>
              <button type={'button'} data-offset={'3'} aria-pressed={'false'} className="py-gutter-sm rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-mono text-mono-sm text-light-on-surface tabular-nums hover:bg-light-surface-container transition-colors duration-state-change" dir={'ltr'}>
                +٣
              </button>
            </div>
          </div>
        </section>
        {/* Reference Method */}
        <section aria-label={'اعتماد الهلال'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            مرجعية الهلال
          </h2>
          <div id={'hilal-method-group'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md divide-y divide-light-outline-variant" role={'radiogroup'} aria-label={'مرجعية الهلال'}>
            <button type={'button'} data-method={'manual'} aria-checked={'true'} className="w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md bg-light-surface-container-low/75 backdrop-blur-sm hover:bg-light-surface-container transition-colors duration-state-change">
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-light-primary" data-design-text-token={'title-md'}>
                  الرؤية الشرعية للهلال (تعديل يدوي)
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  موافقة ثبوت الهلال في بلدك أو لدى مرجع التقليد
                </span>
              </div>
              <span className="material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
            <button type={'button'} data-method={'astro'} aria-checked={'false'} className="w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  التقويم الفلكي القياسي (٠ يوم)
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  الالتزام بالحساب الفلكي دون تقديم أو تأخير
                </span>
              </div>
              <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0 hidden" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
          </div>
        </section>
        {/* Impact Note */}
        <div className="rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 p-gutter-md flex items-start gap-gutter-sm">
          <span className="material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden={'true'}>
            info
          </span>
          <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
            تعديل التاريخ الهجري يُحدّث تلقائياً مواعيد المناسبات الدينية، تذكيرات عشية المناسبة، وأحداث التقويم اليومية.
          </p>
        </div>
        {/* Save Button */}
        <div className="pt-gutter-xs">
          <button type={'button'} id={'save-hijri-btn'} className="w-full inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-lg py-gutter-md bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              check_circle
            </span>
            <span id={'save-hijri-label'} className="font-label text-label-lg" data-design-text-token={'label-lg'}>
              حفظ تعديل التاريخ الهجري
            </span>
          </button>
        </div>
      </main>
    </div>
    </>
  );
}
