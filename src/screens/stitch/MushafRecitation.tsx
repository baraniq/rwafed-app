// @ts-nocheck
// منقول حرفيًا من الستيتش: _61\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var pauseSec = 2;

      function toArabicDigits(val) {
        return String(val).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; });
      }

      function renderPause() {
        var valEl = document.getElementById('pause-val');
        var badgeEl = document.getElementById('pause-badge');
        var ar = toArabicDigits(pauseSec);
        if (valEl) valEl.textContent = ar;
        if (badgeEl) badgeEl.textContent = ar + ' ثانية';

        document.querySelectorAll('#pause-presets button').forEach(function (btn) {
          var active = parseInt(btn.getAttribute('data-sec'), 10) === pauseSec;
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
          btn.className = active
            ? 'py-gutter-sm rounded bg-light-primary border border-light-primary font-label text-label-sm text-light-on-primary tabular-nums transition-colors duration-state-change'
            : 'py-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface tabular-nums hover:bg-light-surface-container transition-colors duration-state-change';
        });
      }

      var minusBtn = document.getElementById('pause-minus-btn');
      var plusBtn = document.getElementById('pause-plus-btn');
      if (minusBtn) {
        minusBtn.addEventListener('click', function () {
          if (pauseSec > 0) { pauseSec--; renderPause(); }
        });
      }
      if (plusBtn) {
        plusBtn.addEventListener('click', function () {
          if (pauseSec < 10) { pauseSec++; renderPause(); }
        });
      }
      document.querySelectorAll('#pause-presets button').forEach(function (btn) {
        btn.addEventListener('click', function () {
          pauseSec = parseInt(btn.getAttribute('data-sec'), 10);
          renderPause();
        });
      });

      var tafsirOpts = document.querySelectorAll('.tafsir-option');
      tafsirOpts.forEach(function (opt) {
        opt.addEventListener('click', function () {
          tafsirOpts.forEach(function (o) {
            var active = o === opt;
            o.setAttribute('aria-checked', active ? 'true' : 'false');
            o.classList.toggle('bg-light-surface-container-low', active);
            var title = o.querySelector('.tafsir-title');
            var check = o.querySelector('.tafsir-check');
            if (title) {
              title.classList.toggle('text-light-primary', active);
              title.classList.toggle('text-light-on-surface', !active);
            }
            if (check) check.classList.toggle('hidden', !active);
          });
          var pill = document.getElementById('tafsir-header-pill');
          var shortName = opt.getAttribute('data-short');
          if (pill && shortName) pill.textContent = shortName;
        });
      });

      var modeOpts = document.querySelectorAll('.mode-option');
      modeOpts.forEach(function (opt) {
        opt.addEventListener('click', function () {
          modeOpts.forEach(function (o) {
            var active = o === opt;
            o.setAttribute('aria-checked', active ? 'true' : 'false');
            o.classList.toggle('bg-light-surface-container-low', active);
            var title = o.querySelector('.mode-title');
            var check = o.querySelector('.mode-check');
            if (title) {
              title.classList.toggle('text-light-primary', active);
              title.classList.toggle('text-light-on-surface', !active);
            }
            if (check) check.classList.toggle('hidden', !active);
          });
        });
      });

      document.querySelectorAll('.mushaf-switch').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var isOn = btn.getAttribute('aria-checked') === 'true';
          var next = !isOn;
          btn.setAttribute('aria-checked', next ? 'true' : 'false');
          var knob = btn.querySelector('span');
          if (next) {
            btn.classList.remove('bg-light-surface-container-highest', 'border', 'border-light-outline-variant', 'justify-end');
            btn.classList.add('bg-light-primary', 'justify-start');
            if (knob) {
              knob.classList.remove('bg-light-on-surface');
              knob.classList.add('bg-light-on-primary');
            }
          } else {
            btn.classList.remove('bg-light-primary', 'justify-start');
            btn.classList.add('bg-light-surface-container-highest', 'border', 'border-light-outline-variant', 'justify-end');
            if (knob) {
              knob.classList.remove('bg-light-on-primary');
              knob.classList.add('bg-light-on-surface');
            }
          }
        });
      });

      var saveBtn = document.getElementById('save-mushaf-btn');
      var saveLabel = document.getElementById('save-mushaf-label');
      if (saveBtn && saveLabel) {
        saveBtn.addEventListener('click', function () {
          saveLabel.textContent = 'تم حفظ إعدادات المصحف والتلاوة';
          setTimeout(function () {
            saveLabel.textContent = 'حفظ إعدادات المصحف والتلاوة';
          }, 2200);
        });
      }
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function MushafRecitation() {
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
              الإعدادات · القرآن الكريم
            </span>
            <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
              المصحف والتلاوة
            </h1>
          </div>
        </div>
        <span id={'tafsir-header-pill'} className="inline-flex items-center rounded-full px-gutter-md py-gutter-xs bg-light-surface-variant text-light-primary border border-light-outline-variant font-label text-label-sm shrink-0" data-design-text-token={'label-sm'}>
          الأمثل
        </span>
      </header>
      <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-xl">
        {/* Default Tafsir */}
        <section aria-label={'التفسير الافتراضي'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            التفسير الافتراضي
          </h2>
          <div id={'tafsir-group'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md divide-y divide-light-outline-variant" role={'radiogroup'} aria-label={'اختيار التفسير الافتراضي'}>
            <button type={'button'} data-short={'الأمثل'} aria-checked={'true'} className="tafsir-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md bg-light-surface-container-low/75 backdrop-blur-sm hover:bg-light-surface-container transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="tafsir-title font-title text-title-md text-light-primary" data-design-text-token={'title-md'}>
                  التفسير الأمثل
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  الشيخ ناصر مكارم الشيرازي
                </span>
              </div>
              <span className="tafsir-check material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
            <button type={'button'} data-short={'الميزان'} aria-checked={'false'} className="tafsir-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="tafsir-title font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  تفسير الميزان
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  العلامة السيد محمد حسين الطباطبائي
                </span>
              </div>
              <span className="tafsir-check material-symbols-outlined text-light-primary text-title-md shrink-0 hidden" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
            <button type={'button'} data-short={'مجمع البيان'} aria-checked={'false'} className="tafsir-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="tafsir-title font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  مجمع البيان في تفسير القرآن
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  الشيخ أمين الدين الطبرسي
                </span>
              </div>
              <span className="tafsir-check material-symbols-outlined text-light-primary text-title-md shrink-0 hidden" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
            <button type={'button'} data-short={'الصافي'} aria-checked={'false'} className="tafsir-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="tafsir-title font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  تفسير الصافي
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  الملا محسن الفيض الكاشاني
                </span>
              </div>
              <span className="tafsir-check material-symbols-outlined text-light-primary text-title-md shrink-0 hidden" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
          </div>
        </section>
        {/* Recitation Mode */}
        <section aria-label={'وضع التلاوة'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            وضع التلاوة
          </h2>
          <div id={'mode-group'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md divide-y divide-light-outline-variant" role={'radiogroup'} aria-label={'وضع التلاوة'}>
            <button type={'button'} aria-checked={'true'} className="mode-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md bg-light-surface-container-low/75 backdrop-blur-sm hover:bg-light-surface-container transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="mode-title font-title text-title-md text-light-primary" data-design-text-token={'title-md'}>
                  استماع فقط
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  تشغيل متواصل للآيات مع تظليل الكلمة المقروءة
                </span>
              </div>
              <span className="mode-check material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
            <button type={'button'} aria-checked={'false'} className="mode-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="mode-title font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  ترديد خلف القارئ
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  تكرار الآية مع مهلة زمنية لترديدها
                </span>
              </div>
              <span className="mode-check material-symbols-outlined text-light-primary text-title-md shrink-0 hidden" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
            <button type={'button'} aria-checked={'false'} className="mode-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="mode-title font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  تسميع وحفظ تفاعلي
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  إظهار الكلمات تدريجياً أثناء التلاوة والتحقق
                </span>
              </div>
              <span className="mode-check material-symbols-outlined text-light-primary text-title-md shrink-0 hidden" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
          </div>
        </section>
        {/* Pause Between Ayahs */}
        <section aria-label={'الفاصل بين الآيات'} className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm px-gutter-xs">
            <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
              الفاصل بين الآيات
            </h2>
            <span id={'pause-badge'} className="font-label text-label-sm text-light-secondary tabular-nums" data-design-text-token={'label-sm'}>
              ٢ ثانية
            </span>
          </div>
          <div className="rounded-md bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md">
              <button type={'button'} id={'pause-minus-btn'} className="w-12 h-12 rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface flex items-center justify-center hover:bg-light-surface-container transition-colors duration-state-change" aria-label={'تقليل الفاصل'}>
                <span className="material-symbols-outlined text-headline-md" aria-hidden={'true'}>
                  remove
                </span>
              </button>
              <div className="flex flex-col items-center">
                <span id={'pause-val'} className="font-headline text-headline-lg text-light-primary tabular-nums" data-design-text-token={'headline-lg'}>
                  ٢
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token={'label-sm'}>
                  ثانية
                </span>
              </div>
              <button type={'button'} id={'pause-plus-btn'} className="w-12 h-12 rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface flex items-center justify-center hover:bg-light-surface-container transition-colors duration-state-change" aria-label={'زيادة الفاصل'}>
                <span className="material-symbols-outlined text-headline-md" aria-hidden={'true'}>
                  add
                </span>
              </button>
            </div>
            <div id={'pause-presets'} className="grid grid-cols-4 gap-gutter-xs" role={'group'} aria-label={'اختيار سريع للفاصل'}>
              <button type={'button'} data-sec={'0'} aria-pressed={'false'} className="py-gutter-sm rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface tabular-nums hover:bg-light-surface-container transition-colors duration-state-change">
                ٠ ث
              </button>
              <button type={'button'} data-sec={'2'} aria-pressed={'true'} className="py-gutter-sm rounded bg-light-primary border border-light-primary font-label text-label-sm text-light-on-primary tabular-nums transition-colors duration-state-change">
                ٢ ث
              </button>
              <button type={'button'} data-sec={'5'} aria-pressed={'false'} className="py-gutter-sm rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface tabular-nums hover:bg-light-surface-container transition-colors duration-state-change">
                ٥ ث
              </button>
              <button type={'button'} data-sec={'10'} aria-pressed={'false'} className="py-gutter-sm rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-on-surface tabular-nums hover:bg-light-surface-container transition-colors duration-state-change">
                ١٠ ث
              </button>
            </div>
          </div>
        </section>
        {/* Reading Comfort */}
        <section aria-label={'خيارات القراءة'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            راحة القراءة
          </h2>
          <div className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md divide-y divide-light-outline-variant">
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                إبقاء الشاشة مضاءة أثناء القراءة
              </span>
              <button type={'button'} role={'switch'} aria-checked={'true'} aria-label={'إبقاء الشاشة مضاءة'} className="mushaf-switch w-12 h-7 rounded-full bg-light-primary p-gutter-xs flex items-center justify-start shrink-0 transition-colors duration-state-change">
                <span className="w-5 h-5 rounded-full bg-light-on-primary">
                </span>
              </button>
            </div>
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                الاهتزاز عند التنقل في المصحف
              </span>
              <button type={'button'} role={'switch'} aria-checked={'true'} aria-label={'الاهتزاز في المصحف'} className="mushaf-switch w-12 h-7 rounded-full bg-light-primary p-gutter-xs flex items-center justify-start shrink-0 transition-colors duration-state-change">
                <span className="w-5 h-5 rounded-full bg-light-on-primary">
                </span>
              </button>
            </div>
          </div>
        </section>
        {/* Save Button */}
        <div className="pt-gutter-xs">
          <button type={'button'} id={'save-mushaf-btn'} className="w-full inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-lg py-gutter-md bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              check_circle
            </span>
            <span id={'save-mushaf-label'} className="font-label text-label-lg" data-design-text-token={'label-lg'}>
              حفظ إعدادات المصحف والتلاوة
            </span>
          </button>
        </div>
      </main>
    </div>
    </>
  );
}
