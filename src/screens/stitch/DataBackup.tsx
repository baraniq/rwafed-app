// @ts-nocheck
// منقول حرفيًا من الستيتش: _57\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var createBtn = document.getElementById('create-backup-btn');
      var createLabel = document.getElementById('create-backup-label');
      var lastTime = document.getElementById('last-backup-time');
      var statusPill = document.getElementById('backup-status-pill');

      if (createBtn && createLabel) {
        createBtn.addEventListener('click', function () {
          createLabel.textContent = 'تم إنشاء النسخة الاحتياطية بنجاح';
          if (lastTime) lastTime.textContent = 'الآن · ٤.٢ ميجابايت';
          if (statusPill) statusPill.textContent = 'محدّثة';
          setTimeout(function () {
            createLabel.textContent = 'إنشاء نسخة احتياطية الآن';
          }, 2200);
        });
      }

      var autoToggle = document.getElementById('auto-backup-toggle');
      var autoDesc = document.getElementById('auto-backup-desc');
      if (autoToggle) {
        autoToggle.addEventListener('click', function () {
          var isOn = autoToggle.getAttribute('aria-checked') === 'true';
          var next = !isOn;
          autoToggle.setAttribute('aria-checked', next ? 'true' : 'false');
          var knob = autoToggle.querySelector('span');
          if (next) {
            autoToggle.classList.remove('bg-light-surface-container-highest', 'border', 'border-light-outline-variant', 'justify-end');
            autoToggle.classList.add('bg-light-primary', 'justify-start');
            if (knob) {
              knob.classList.remove('bg-light-on-surface');
              knob.classList.add('bg-light-on-primary');
            }
            if (autoDesc) autoDesc.textContent = 'مفعّل — يحتفظ بنسخ آخر ٧ أيام محلياً';
          } else {
            autoToggle.classList.remove('bg-light-primary', 'justify-start');
            autoToggle.classList.add('bg-light-surface-container-highest', 'border', 'border-light-outline-variant', 'justify-end');
            if (knob) {
              knob.classList.remove('bg-light-on-primary');
              knob.classList.add('bg-light-on-surface');
            }
            if (autoDesc) autoDesc.textContent = 'متوقف — لن يتم إنشاء نسخ يومية تلقائياً';
          }
        });
      }

      document.querySelectorAll('.restore-day-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var day = btn.getAttribute('data-restore-day') || '';
          btn.textContent = 'تمت الاستعادة';
          if (statusPill) statusPill.textContent = 'استعيدت (' + day + ')';
          setTimeout(function () {
            btn.textContent = 'استعادة';
          }, 2200);
        });
      });

      var importBtn = document.getElementById('import-backup-btn');
      var importLabel = document.getElementById('import-backup-label');
      if (importBtn && importLabel) {
        importBtn.addEventListener('click', function () {
          importLabel.textContent = 'تمت استعادة الملف بنجاح';
          setTimeout(function () {
            importLabel.textContent = 'اختيار ملف نسخة احتياطية';
          }, 2200);
        });
      }

      var clearTrigger = document.getElementById('clear-data-trigger');
      var clearBox = document.getElementById('clear-confirm-box');
      var confirmClear = document.getElementById('confirm-clear-btn');
      var cancelClear = document.getElementById('cancel-clear-btn');

      if (clearTrigger && clearBox) {
        clearTrigger.addEventListener('click', function () {
          clearBox.classList.remove('hidden');
          clearTrigger.classList.add('hidden');
        });
      }
      if (cancelClear && clearBox && clearTrigger) {
        cancelClear.addEventListener('click', function () {
          clearBox.classList.add('hidden');
          clearTrigger.classList.remove('hidden');
        });
      }
      if (confirmClear && clearBox && clearTrigger) {
        confirmClear.addEventListener('click', function () {
          clearBox.classList.add('hidden');
          clearTrigger.classList.remove('hidden');
          if (statusPill) statusPill.textContent = 'تم المسح';
        });
      }
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function DataBackup() {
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
              الإعدادات · البيانات والتخزين
            </span>
            <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
              البيانات والنسخ الاحتياطي
            </h1>
          </div>
        </div>
        <span id={'backup-status-pill'} className="inline-flex items-center rounded-full px-gutter-md py-gutter-xs bg-light-surface-variant text-light-primary border border-light-outline-variant font-label text-label-sm shrink-0" data-design-text-token={'label-sm'}>
          محفوظة
        </span>
      </header>
      <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-xl">
        {/* Last Backup & Included Data Summary */}
        <section aria-label={'ملخص النسخة الاحتياطية'} className="rounded-lg bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-start justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs min-w-0 flex-1">
              <span className="font-label text-label-sm text-light-secondary" data-design-text-token={'label-sm'}>
                آخر نسخة احتياطية
              </span>
              <p id={'last-backup-time'} className="font-headline text-headline-lg text-light-primary tabular-nums" data-design-text-token={'headline-lg'}>
                اليوم، ١٠:١٥ ص
              </p>
              <p id={'last-backup-size'} className="font-body text-body-md text-light-on-surface-variant tabular-nums" data-design-text-token={'body-md'}>
                حجم البيانات المحفوظة: ٤.٢ ميجابايت
              </p>
            </div>
            <span className="material-symbols-outlined text-light-primary text-headline-md shrink-0" aria-hidden={'true'}>
              cloud_done
            </span>
          </div>
          <div className="flex flex-wrap gap-gutter-xs">
            <span className="inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-xs font-label text-label-sm text-light-on-surface" data-design-text-token={'label-sm'}>
              <span className="material-symbols-outlined text-label-md text-light-primary" aria-hidden={'true'}>
                bookmark
              </span>
              العلامات المرجعية
            </span>
            <span className="inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-xs font-label text-label-sm text-light-on-surface" data-design-text-token={'label-sm'}>
              <span className="material-symbols-outlined text-label-md text-light-primary" aria-hidden={'true'}>
                edit_note
              </span>
              الملاحظات
            </span>
            <span className="inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-xs font-label text-label-sm text-light-on-surface" data-design-text-token={'label-sm'}>
              <span className="material-symbols-outlined text-label-md text-light-primary" aria-hidden={'true'}>
                auto_stories
              </span>
              الختمات
            </span>
            <span className="inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-xs font-label text-label-sm text-light-on-surface" data-design-text-token={'label-sm'}>
              <span className="material-symbols-outlined text-label-md text-light-primary" aria-hidden={'true'}>
                tune
              </span>
              الإعدادات
            </span>
          </div>
        </section>
        {/* Manual Backup Action */}
        <section aria-label={'النسخ الاحتياطي اليدوي'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            نسخ احتياطي يدوي
          </h2>
          <div className="rounded-md bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 p-gutter-md flex flex-col gap-gutter-md">
            <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
              احفظ نسخة فورية من علاماتك وملاحظاتك وسجلّ الختمات وقضاء الصلوات على جهازك أو السحابة.
            </p>
            <button type={'button'} id={'create-backup-btn'} className="w-full inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-lg py-gutter-md bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change">
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                backup
              </span>
              <span id={'create-backup-label'} className="font-label text-label-lg" data-design-text-token={'label-lg'}>
                إنشاء نسخة احتياطية الآن
              </span>
            </button>
          </div>
        </section>
        {/* Auto Backup & 7-Day History */}
        <section aria-label={'النسخ الاحتياطي التلقائي'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            النسخ الاحتياطي التلقائي
          </h2>
          <div className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md divide-y divide-light-outline-variant">
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  حفظ يومي تلقائي
                </span>
                <span id={'auto-backup-desc'} className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  مفعّل — يحتفظ بنسخ آخر ٧ أيام محلياً
                </span>
              </div>
              <button type={'button'} id={'auto-backup-toggle'} role={'switch'} aria-checked={'true'} aria-label={'النسخ الاحتياطي التلقائي'} className="w-12 h-7 rounded-full bg-light-primary p-gutter-xs flex items-center justify-start shrink-0 transition-colors duration-state-change">
                <span className="w-5 h-5 rounded-full bg-light-on-primary">
                </span>
              </button>
            </div>
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  اليوم · الأربعاء ٩ ديسمبر
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant tabular-nums" data-design-text-token={'body-md'}>
                  ١٠:١٥ ص · ٤.٢ ميجابايت
                </span>
              </div>
              <button type={'button'} data-restore-day={'اليوم'} className="restore-day-btn rounded px-gutter-md py-gutter-xs bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-primary hover:bg-light-surface-container transition-colors duration-state-change shrink-0">
                استعادة
              </button>
            </div>
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  أمس · الثلاثاء ٨ ديسمبر
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant tabular-nums" data-design-text-token={'body-md'}>
                  ٠٢:٠٠ ص · ٤.١ ميجابايت
                </span>
              </div>
              <button type={'button'} data-restore-day={'أمس'} className="restore-day-btn rounded px-gutter-md py-gutter-xs bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-primary hover:bg-light-surface-container transition-colors duration-state-change shrink-0">
                استعادة
              </button>
            </div>
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  الإثنين ٧ ديسمبر
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant tabular-nums" data-design-text-token={'body-md'}>
                  ٠٢:٠٠ ص · ٤.٠ ميجابايت
                </span>
              </div>
              <button type={'button'} data-restore-day={'٧ ديسمبر'} className="restore-day-btn rounded px-gutter-md py-gutter-xs bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-primary hover:bg-light-surface-container transition-colors duration-state-change shrink-0">
                استعادة
              </button>
            </div>
          </div>
        </section>
        {/* Restore from File */}
        <section aria-label={'استعادة من ملف'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            استعادة من ملف
          </h2>
          <div className="rounded-md bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 p-gutter-md flex flex-col gap-gutter-md">
            <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
              استورد ملف نسخة احتياطية محفوظاً مسبقاً على جهازك لاسترجاع جميع بياناتك.
            </p>
            <button type={'button'} id={'import-backup-btn'} className="w-full inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-lg py-gutter-md bg-light-surface-container-low/75 backdrop-blur-sm text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change">
              <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden={'true'}>
                upload_file
              </span>
              <span id={'import-backup-label'} className="font-label text-label-lg" data-design-text-token={'label-lg'}>
                اختيار ملف نسخة احتياطية
              </span>
            </button>
          </div>
        </section>
        {/* Danger Zone: Clear All Data */}
        <section aria-label={'منطقة الخطر'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-error px-gutter-xs" data-design-text-token={'headline-md'}>
            مسح البيانات
          </h2>
          <div className="rounded-md bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-error/40 p-gutter-md flex flex-col gap-gutter-md">
            <p className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
              يؤدي هذا الإجراء إلى حذف جميع العلامات، الملاحظات، سجلّ الختمات، والإعدادات المخصّصة من هذا الجهاز.
            </p>
            <button type={'button'} id={'clear-data-trigger'} className="w-full inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-lg py-gutter-md bg-light-error-container text-light-on-error-container hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error transition-opacity duration-state-change">
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                delete_forever
              </span>
              <span className="font-label text-label-lg" data-design-text-token={'label-lg'}>
                مسح جميع البيانات
              </span>
            </button>
            <div id={'clear-confirm-box'} className="hidden rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-error/40 p-gutter-md flex flex-col gap-gutter-sm">
              <p className="font-title text-title-md text-light-error" data-design-text-token={'title-md'}>
                هل أنت متأكد من مسح جميع البيانات؟
              </p>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <button type={'button'} id={'confirm-clear-btn'} className="rounded py-gutter-sm bg-light-error text-light-on-error font-label text-label-sm">
                  تأكيد المسح
                </button>
                <button type={'button'} id={'cancel-clear-btn'} className="rounded py-gutter-sm bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm">
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
    </>
  );
}
