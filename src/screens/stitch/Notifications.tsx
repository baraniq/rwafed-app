// @ts-nocheck
// منقول حرفيًا من الستيتش: _60\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { runNotifications } from '../../stitch/notifications';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      document.querySelectorAll('.notif-switch').forEach(function (btn) {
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

          if (btn.id === 'quiet-mode-switch') {
            var qDesc = document.getElementById('quiet-mode-desc');
            if (qDesc) {
              qDesc.textContent = next
                ? 'مفعّل — كتم الإشعارات غير العاجلة ليلاً'
                : 'متوقف — تصلك التنبيهات في كل الأوقات';
            }
          }
        });
      });

      var soundOpts = document.querySelectorAll('.sound-option');
      soundOpts.forEach(function (opt) {
        opt.addEventListener('click', function () {
          soundOpts.forEach(function (o) {
            var active = o === opt;
            o.setAttribute('aria-checked', active ? 'true' : 'false');
            o.classList.toggle('bg-light-surface-container-low', active);
            var title = o.querySelector('.sound-title');
            var check = o.querySelector('.sound-check');
            if (title) {
              title.classList.toggle('text-light-primary', active);
              title.classList.toggle('text-light-on-surface', !active);
            }
            if (check) check.classList.toggle('hidden', !active);
          });
        });
      });

      var previewBtn = document.getElementById('preview-sound-btn');
      var previewLabel = document.getElementById('preview-sound-label');
      var previewIcon = document.getElementById('preview-sound-icon');
      if (previewBtn && previewLabel && previewIcon) {
        previewBtn.addEventListener('click', function () {
          previewLabel.textContent = 'جارٍ التشغيل...';
          previewIcon.textContent = 'graphic_eq';
          setTimeout(function () {
            previewLabel.textContent = 'تجربة الصوت';
            previewIcon.textContent = 'volume_up';
          }, 1800);
        });
      }

      var clearLogBtn = document.getElementById('clear-log-btn');
      var logList = document.getElementById('notif-log-list');
      if (clearLogBtn && logList) {
        clearLogBtn.addEventListener('click', function () {
          logList.innerHTML = '<div class="p-gutter-lg text-center font-body text-body-md text-light-on-surface-variant">سجل الإشعارات فارغ حالياً</div>';
        });
      }
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function Notifications() {
  useEffect(runNotifications, []);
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
              الإعدادات · الإشعارات
            </span>
            <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
              إشعارات التطبيق ونغماتها
            </h1>
          </div>
        </div>
        <span id={'notif-status-pill'} className="inline-flex items-center rounded-full px-gutter-md py-gutter-xs bg-light-surface-variant text-light-primary border border-light-outline-variant font-label text-label-sm shrink-0" data-design-text-token={'label-sm'}>
          مفعّلة
        </span>
      </header>
      <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-xl">
        {/* Lock Screen Notification Preview Link */}
        <a href={'#/s/LockScreenNotifications'} className="rounded-md bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 transition-colors duration-state-change">
          <div className="flex items-center gap-gutter-md min-w-0">
            <span className="w-10 h-10 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                lock
              </span>
            </span>
            <div className="flex flex-col min-w-0">
              <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                معاينة بطاقات شاشة القفل
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                الأذان والتذكير بالدعاء وسؤال «هل صلّيت؟»
              </span>
            </div>
          </div>
          <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
            chevron_left
          </span>
        </a>
        {/* Notification Channels */}
        <section aria-label={'قنوات الإشعارات'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            قنوات التنبيه
          </h2>
          <div className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md divide-y divide-light-outline-variant">
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  تنبيهات الأذان وأوقات الصلاة
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  إشعار صوتي عند دخول وقت كل صلاة
                </span>
              </div>
              <button type={'button'} role={'switch'} aria-checked={'true'} aria-label={'تنبيهات الأذان'} className="notif-switch w-12 h-7 rounded-full bg-light-primary p-gutter-xs flex items-center justify-start shrink-0 transition-colors duration-state-change">
                <span className="w-5 h-5 rounded-full bg-light-on-primary">
                </span>
              </button>
            </div>
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  متابعة الصلاة (بعد ١٥ دقيقة)
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  سؤال «هل صليت اليوم؟» مع الإضافة لحاسبة القضاء
                </span>
              </div>
              <button type={'button'} role={'switch'} aria-checked={'true'} aria-label={'متابعة الصلاة'} className="notif-switch w-12 h-7 rounded-full bg-light-primary p-gutter-xs flex items-center justify-start shrink-0 transition-colors duration-state-change">
                <span className="w-5 h-5 rounded-full bg-light-on-primary">
                </span>
              </button>
            </div>
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  المناسبات وأحداث التقويم
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  عشية المناسبة وأحكام قص الأظافر والأيام المباركة
                </span>
              </div>
              <button type={'button'} role={'switch'} aria-checked={'true'} aria-label={'المناسبات وأحداث التقويم'} className="notif-switch w-12 h-7 rounded-full bg-light-primary p-gutter-xs flex items-center justify-start shrink-0 transition-colors duration-state-change">
                <span className="w-5 h-5 rounded-full bg-light-on-primary">
                </span>
              </button>
            </div>
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  الورد القرآني والختمات
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  تذكير يومي بمتابعة الجزء المخصص
                </span>
              </div>
              <button type={'button'} role={'switch'} aria-checked={'false'} aria-label={'الورد القرآني'} className="notif-switch w-12 h-7 rounded-full bg-light-surface-container-highest border border-light-outline-variant p-gutter-xs flex items-center justify-end shrink-0 transition-colors duration-state-change">
                <span className="w-5 h-5 rounded-full bg-light-on-surface">
                </span>
              </button>
            </div>
          </div>
        </section>
        {/* Notification Sounds & Adhan Voice */}
        <section aria-label={'نغمات الإشعارات والأذان'} className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm px-gutter-xs">
            <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
              نغمات الإشعارات
            </h2>
            <button type={'button'} id={'preview-sound-btn'} className="inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-gutter-xs bg-light-surface-variant text-light-primary border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container transition-colors duration-state-change shrink-0">
              <span id={'preview-sound-icon'} className="material-symbols-outlined text-label-sm" aria-hidden={'true'}>
                volume_up
              </span>
              <span id={'preview-sound-label'}>
                تجربة الصوت
              </span>
            </button>
          </div>
          <div id={'sound-options-group'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md divide-y divide-light-outline-variant" role={'radiogroup'} aria-label={'اختيار نغمة الإشعار'}>
            <button type={'button'} data-sound={'أذان العتبة الحسينية'} aria-checked={'true'} className="sound-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md bg-light-surface-container-low/75 backdrop-blur-sm hover:bg-light-surface-container transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="sound-title font-title text-title-md text-light-primary" data-design-text-token={'title-md'}>
                  أذان العتبة الحسينية المقدسة
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  الصوت الافتراضي لتنبيهات الصلاة
                </span>
              </div>
              <span className="sound-check material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
            <button type={'button'} data-sound={'أذان العتبة العلوية'} aria-checked={'false'} className="sound-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="sound-title font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  أذان العتبة العلوية المقدسة
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  صوت نقي مسجّل من النجف الأشرف
                </span>
              </div>
              <span className="sound-check material-symbols-outlined text-light-primary text-title-md shrink-0 hidden" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
            <button type={'button'} data-sound={'نغمة روافد الهادئة'} aria-checked={'false'} className="sound-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="sound-title font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  نغمة روافد الهادئة
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  تنبيه خفيف للمناسبات والتذكيرات
                </span>
              </div>
              <span className="sound-check material-symbols-outlined text-light-primary text-title-md shrink-0 hidden" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
            <button type={'button'} data-sound={'صامت مع اهتزاز'} aria-checked={'false'} className="sound-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="sound-title font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  صامت مع اهتزاز فقط
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  إشعار مرئي واهتزاز دون صوت
                </span>
              </div>
              <span className="sound-check material-symbols-outlined text-light-primary text-title-md shrink-0 hidden" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
          </div>
        </section>
        {/* Quiet Mode */}
        <section aria-label={'الوضع الهادئ'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            الوضع الهادئ
          </h2>
          <div className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md divide-y divide-light-outline-variant">
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  جدولة الوضع الهادئ ليلاً
                </span>
                <span id={'quiet-mode-desc'} className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  متوقف — تصلك التنبيهات في كل الأوقات
                </span>
              </div>
              <button type={'button'} id={'quiet-mode-switch'} role={'switch'} aria-checked={'false'} aria-label={'الوضع الهادئ'} className="notif-switch w-12 h-7 rounded-full bg-light-surface-container-highest border border-light-outline-variant p-gutter-xs flex items-center justify-end shrink-0 transition-colors duration-state-change">
                <span className="w-5 h-5 rounded-full bg-light-on-surface">
                </span>
              </button>
            </div>
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                الفترة الزمنية
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums" data-design-text-token={'label-sm'}>
                ١١:٠٠ م — ٠٤:٣٠ ص
              </span>
            </div>
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                استثناء أذان الفجر
              </span>
              <button type={'button'} role={'switch'} aria-checked={'true'} aria-label={'استثناء أذان الفجر'} className="notif-switch w-12 h-7 rounded-full bg-light-primary p-gutter-xs flex items-center justify-start shrink-0 transition-colors duration-state-change">
                <span className="w-5 h-5 rounded-full bg-light-on-primary">
                </span>
              </button>
            </div>
          </div>
        </section>
        {/* Recent Notification Log */}
        <section aria-label={'سجل الإشعارات الأخيرة'} className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm px-gutter-xs">
            <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
              سجل الإشعارات
            </h2>
            <button type={'button'} id={'clear-log-btn'} className="font-label text-label-sm text-light-error hover:underline">
              مسح السجل
            </button>
          </div>
          <div id={'notif-log-list'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md divide-y divide-light-outline-variant">
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  أذان الظهرين · النجف الأشرف
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant tabular-nums" data-design-text-token={'body-md'}>
                  اليوم، ١١:٥٥ ص
                </span>
              </div>
              <span className="material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden={'true'}>
                notifications_active
              </span>
            </div>
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  متابعة الصلاة: هل صليت الظهر؟
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant tabular-nums" data-design-text-token={'body-md'}>
                  اليوم، ١٢:١٠ م · تم التأكيد (نعم)
                </span>
              </div>
              <span className="material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden={'true'}>
                task_alt
              </span>
            </div>
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  أحداث التقويم: يُسن قص الأظافر غداً
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant tabular-nums" data-design-text-token={'body-md'}>
                  أمس، ٠٥:٣٠ م
                </span>
              </div>
              <span className="material-symbols-outlined text-light-secondary text-title-md shrink-0" aria-hidden={'true'}>
                event
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
    </>
  );
}
