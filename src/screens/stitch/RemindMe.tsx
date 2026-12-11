// @ts-nocheck
// منقول حرفيًا من الستيتش: _74\code.html
// صنف <body> الأصلي: bg-dark-surface text-dark-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { runRemindMe } from '../../stitch/remindMe';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      const ayahSamples = {
        khatma: {
          ref: 'سورة الفاتحة · ١',
          text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿١﴾'
        },
        random: {
          ref: 'سورة الرعد · ٢٨',
          text: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ﴿٢٨﴾'
        }
      };

      const hadithSamples = {
        nahj: {
          sequential: {
            source: 'نهج البلاغة · الخطبة الأولى',
            text: 'قال الإمام علي عليه السلام: «الحمد لله الذي لا يبلغ مدحته القائلون، ولا يحصي نعماءه العادّون».'
          },
          random: {
            source: 'نهج البلاغة',
            text: 'قال الإمام علي عليه السلام: «قيمة كلّ امرئٍ ما يُحسنه».'
          }
        },
        jami: {
          sequential: {
            source: 'جامع أحاديث الشيعة · كتاب العقل',
            text: 'عن الإمام الصادق عليه السلام: «أفضل العبادة إدمان التفكّر في الله وفي قدرته».'
          },
          random: {
            source: 'جامع أحاديث الشيعة',
            text: 'عن النبي الأكرم صلى الله عليه وآله: «إنّما بُعثتُ لأتمّم مكارم الأخلاق».'
          }
        }
      };

      let hadithSource = 'nahj';
      let hadithMode = 'random';
      let qadaAdded = 0;

      function toArabicDigits(val) {
        return String(val).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
      }

      function setGroupActive(group, activeBtn) {
        const buttons = group.querySelectorAll('button');
        buttons.forEach((btn) => {
          const isSelected = btn === activeBtn;
          btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
          btn.classList.toggle('bg-dark-primary', isSelected);
          btn.classList.toggle('text-dark-on-primary', isSelected);
          btn.classList.toggle('border-dark-primary', isSelected);
          btn.classList.toggle('bg-dark-surface-container', !isSelected);
          btn.classList.toggle('text-dark-on-surface', !isSelected);
          btn.classList.toggle('border-dark-outline-variant', !isSelected);
          btn.classList.toggle('hover:bg-dark-surface-container-high', !isSelected);
        });
      }

      const ayahGroup = document.querySelector('[aria-label="طريقة اختيار الآية"]');
      const ayahRef = document.getElementById('ayah-preview-ref');
      const ayahText = document.getElementById('ayah-preview-text');
      if (ayahGroup && ayahRef && ayahText) {
        const ayahBtns = ayahGroup.querySelectorAll('button');
        ayahBtns.forEach((btn, idx) => {
          btn.addEventListener('click', () => {
            setGroupActive(ayahGroup, btn);
            const sample = idx === 0 ? ayahSamples.khatma : ayahSamples.random;
            ayahRef.textContent = sample.ref;
            ayahText.textContent = sample.text;
          });
        });
      }

      const sourceGroup = document.querySelector('[aria-label="مصدر الحديث"]');
      const hadithModeGroup = document.querySelector('[aria-label="طريقة اختيار الحديث"]');
      const hadithSourceEl = document.getElementById('hadith-preview-source');
      const hadithTextEl = document.getElementById('hadith-preview-text');

      function updateHadithPreview() {
        if (!hadithSourceEl || !hadithTextEl) return;
        const sample = hadithSamples[hadithSource][hadithMode];
        hadithSourceEl.textContent = sample.source;
        hadithTextEl.textContent = sample.text;
      }

      if (sourceGroup) {
        sourceGroup.querySelectorAll('button').forEach((btn, idx) => {
          btn.addEventListener('click', () => {
            setGroupActive(sourceGroup, btn);
            hadithSource = idx === 0 ? 'nahj' : 'jami';
            updateHadithPreview();
          });
        });
      }

      if (hadithModeGroup) {
        hadithModeGroup.querySelectorAll('button').forEach((btn, idx) => {
          btn.addEventListener('click', () => {
            setGroupActive(hadithModeGroup, btn);
            hadithMode = idx === 0 ? 'sequential' : 'random';
            updateHadithPreview();
          });
        });
      }

      // Prayer follow-up timing group
      const prayerTimingGroup = document.querySelector('[aria-label="وقت إرسال إشعار متابعة الصلاة"]');
      if (prayerTimingGroup) {
        prayerTimingGroup.querySelectorAll('button').forEach((btn) => {
          btn.addEventListener('click', () => setGroupActive(prayerTimingGroup, btn));
        });
      }

      // Interactive Yes/No prayer notification simulation -> auto-add to Qada calculator
      const yesBtn = document.getElementById('prayer-yes-btn');
      const noBtn = document.getElementById('prayer-no-btn');
      const followupStatus = document.getElementById('prayer-followup-status');
      const qadaBadge = document.getElementById('qada-count-badge');
      if (yesBtn && noBtn && followupStatus && qadaBadge) {
        yesBtn.addEventListener('click', () => {
          followupStatus.textContent = 'تقبّل الله طاعاتكم · تم تسجيل أداء صلاة الظهر';
          followupStatus.classList.remove('text-dark-error');
          followupStatus.classList.add('text-dark-primary');
        });
        noBtn.addEventListener('click', () => {
          qadaAdded += 1;
          followupStatus.textContent = 'تمت إضافة صلاة ظهر إلى حاسبة قضاء الصلوات آلياً';
          followupStatus.classList.remove('text-dark-primary');
          followupStatus.classList.add('text-dark-error');
          qadaBadge.textContent = 'القضاء: ' + toArabicDigits(qadaAdded);
        });
      }

      // Occasions eve/night timing toggle
      const occasionGroup = document.querySelector('[aria-label="توقيت تذكير المناسبات"]');
      const occTitle = document.getElementById('occasion-preview-title');
      const occText = document.getElementById('occasion-preview-text');
      if (occasionGroup && occTitle && occText) {
        occasionGroup.querySelectorAll('button').forEach((btn, idx) => {
          btn.addEventListener('click', () => {
            setGroupActive(occasionGroup, btn);
            if (idx === 0) {
              occTitle.textContent = 'تذكير عشية اليوم المحدد';
              occText.textContent = 'غداً: ذكرى ولادة أو شهادة من المناسبات الإسلامية · راجع أعمال الليلة المخصوصة.';
            } else {
              occTitle.textContent = 'تذكير في ليلة المناسبة';
              occText.textContent = 'الليلة: إحياء ليلة المناسبة المباركة بأدعيتها وزياراتها المخصوصة.';
            }
          });
        });
      }

      // Multi-select chip toggles
      document.querySelectorAll('[data-chip-toggle="true"]').forEach((chip) => {
        chip.addEventListener('click', () => {
          const next = chip.getAttribute('aria-pressed') !== 'true';
          chip.setAttribute('aria-pressed', next ? 'true' : 'false');
          chip.classList.toggle('bg-dark-primary', next);
          chip.classList.toggle('text-dark-on-primary', next);
          chip.classList.toggle('border-dark-primary', next);
          chip.classList.toggle('bg-dark-surface-container', !next);
          chip.classList.toggle('text-dark-on-surface', !next);
          chip.classList.toggle('border-dark-outline-variant', !next);
        });
      });

      document.querySelectorAll('button[role="switch"]').forEach((sw) => {
        sw.addEventListener('click', () => {
          const checked = sw.getAttribute('aria-checked') === 'true';
          const next = !checked;
          sw.setAttribute('aria-checked', next ? 'true' : 'false');
          sw.classList.toggle('bg-dark-primary', next);
          sw.classList.toggle('bg-dark-surface-container-highest', !next);
          sw.classList.toggle('justify-end', !next);
          const knob = sw.querySelector('span');
          if (knob) {
            knob.classList.toggle('bg-light-on-primary', next);
            knob.classList.toggle('bg-light-on-surface', !next);
          }
          const section = sw.closest('section');
          const card = section && section.querySelector('div.rounded-md');
          if (card) {
            card.classList.toggle('opacity-50', !next);
          }
        });
      });

      ['ayah-time', 'hadith-time', 'calendar-time'].forEach((id) => {
        const input = document.getElementById(id);
        if (!input) return;
        const periodSpan = input.nextElementSibling;
        input.addEventListener('change', () => {
          if (!periodSpan || !input.value) return;
          const hour = parseInt(input.value.split(':')[0], 10);
          periodSpan.textContent = hour < 12 ? 'صباحاً' : 'مساءً';
        });
      });

      const saveBtn = document.getElementById('save-reminders-btn');
      const saveLabel = document.getElementById('save-reminders-label');
      if (saveBtn && saveLabel) {
        saveBtn.addEventListener('click', () => {
          saveLabel.textContent = 'تم حفظ إعدادات التذكير';
          setTimeout(() => {
            saveLabel.textContent = 'حفظ إعدادات التذكير';
          }, 2000);
        });
      }
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function RemindMe() {
  useEffect(runRemindMe, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-dark-surface-container-lowest via-dark-background to-dark-primary-container/25 flex flex-col pb-gutter-xl">
      {/* Contextual Header */}
      <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-dark-outline-variant bg-dark-surface/75 backdrop-blur-md">
        <div className="flex items-center gap-gutter-sm min-w-0">
          {/* COMPONENT: button-icon */}
          <a href={'#/more'} data-component-id={'button-icon'} data-component-type={'button'} data-component-variant={'icon'} aria-label={'العودة إلى المزيد'} className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-dark-surface-container-low/75 backdrop-blur-md text-dark-on-surface border border-dark-outline-variant/60 hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-state-change ease-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_forward
            </span>
          </a>
          <div className="flex flex-col min-w-0">
            <span className="font-label text-label-sm text-dark-secondary" data-design-text-token={'label-sm'}>
              المزيد · التذكير اليومي
            </span>
            <h1 className="font-headline text-headline-md text-dark-on-surface" data-design-text-token={'headline-md'}>
              ذكّرني
            </h1>
          </div>
        </div>
        <span className="inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-gutter-xs bg-dark-surface-variant text-dark-primary border border-dark-outline-variant shrink-0">
          <span className="material-symbols-outlined text-label-lg" aria-hidden={'true'}>
            notifications_active
          </span>
          <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
            مفعّل
          </span>
        </span>
      </header>
      <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-xl">
        {/* Section 1: تذكير بآية */}
        <section aria-label={'تذكير بآية'} className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between px-gutter-xs">
            <h2 className="font-headline text-headline-md text-dark-on-surface" data-design-text-token={'headline-md'}>
              تذكير بآية
            </h2>
            <button type={'button'} role={'switch'} aria-checked={'true'} aria-label={'تفعيل التذكير بآية'} className="inline-flex items-center w-12 h-7 rounded-full bg-dark-primary p-gutter-xs transition-colors duration-state-change">
              <span className="w-5 h-5 rounded-full bg-light-on-primary shadow-sm">
              </span>
            </button>
          </div>
          <div className="rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-md">
            {/* طريقة الإرسال */}
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                طريقة اختيار الآية
              </span>
              <div className="grid grid-cols-2 gap-gutter-sm" role={'group'} aria-label={'طريقة اختيار الآية'}>
                <button type={'button'} aria-pressed={'true'} className="flex items-center justify-center gap-gutter-xs rounded px-gutter-md py-gutter-sm bg-dark-primary text-dark-on-primary border border-dark-primary transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    auto_stories
                  </span>
                  <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
                    من أول المصحف (ختمة)
                  </span>
                </button>
                <button type={'button'} aria-pressed={'false'} className="flex items-center justify-center gap-gutter-xs rounded px-gutter-md py-gutter-sm bg-dark-surface-container/75 backdrop-blur-sm text-dark-on-surface border border-dark-outline-variant/60 hover:bg-dark-surface-container-high transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    shuffle
                  </span>
                  <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
                    بشكل عشوائي
                  </span>
                </button>
              </div>
            </div>
            {/* وقت الإرسال */}
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor={'ayah-time'} className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                وقت الإرسال اليومي
              </label>
              <div className="flex items-center gap-gutter-sm">
                <input id={'ayah-time'} type={'time'} defaultValue={'06:30'} dir={'ltr'} className="flex-1 rounded bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 px-gutter-md py-gutter-sm font-mono text-mono-sm text-dark-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-dark-primary focus:border-dark-primary" />
                <span className="font-label text-label-sm text-dark-on-surface-variant bg-dark-surface-container/75 backdrop-blur-sm px-gutter-md py-gutter-sm rounded border border-dark-outline-variant/60 shrink-0" data-design-text-token={'label-sm'}>
                  صباحاً
                </span>
              </div>
            </div>
            {/* معاينة الآية */}
            <div className="rounded bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 p-gutter-md flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm text-dark-secondary" data-design-text-token={'label-sm'}>
                  معاينة التذكير التالي
                </span>
                <span id={'ayah-preview-ref'} className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums" data-design-text-token={'mono-sm'}>
                  سورة الفاتحة · ١
                </span>
              </div>
              <p id={'ayah-preview-text'} className="font-quran text-quran-md text-dark-on-surface" data-design-text-token={'quran-md'}>
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿١﴾
              </p>
            </div>
          </div>
        </section>
        {/* Section 2: تذكير بحديث */}
        <section aria-label={'تذكير بحديث'} className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between px-gutter-xs">
            <h2 className="font-headline text-headline-md text-dark-on-surface" data-design-text-token={'headline-md'}>
              تذكير بحديث
            </h2>
            <button type={'button'} role={'switch'} aria-checked={'true'} aria-label={'تفعيل التذكير بحديث'} className="inline-flex items-center w-12 h-7 rounded-full bg-dark-primary p-gutter-xs transition-colors duration-state-change">
              <span className="w-5 h-5 rounded-full bg-light-on-primary shadow-sm">
              </span>
            </button>
          </div>
          <div className="rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-md">
            {/* مصدر الحديث */}
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                مصدر الحديث
              </span>
              <div className="grid grid-cols-2 gap-gutter-sm" role={'group'} aria-label={'مصدر الحديث'}>
                <button type={'button'} aria-pressed={'true'} className="flex items-center justify-center gap-gutter-xs rounded px-gutter-md py-gutter-sm bg-dark-primary text-dark-on-primary border border-dark-primary transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    import_contacts
                  </span>
                  <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
                    نهج البلاغة
                  </span>
                </button>
                <button type={'button'} aria-pressed={'false'} className="flex items-center justify-center gap-gutter-xs rounded px-gutter-md py-gutter-sm bg-dark-surface-container/75 backdrop-blur-sm text-dark-on-surface border border-dark-outline-variant/60 hover:bg-dark-surface-container-high transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    library_books
                  </span>
                  <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
                    جامع الأحاديث
                  </span>
                </button>
              </div>
            </div>
            {/* طريقة الإرسال */}
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                طريقة اختيار الحديث
              </span>
              <div className="grid grid-cols-2 gap-gutter-sm" role={'group'} aria-label={'طريقة اختيار الحديث'}>
                <button type={'button'} aria-pressed={'false'} className="flex items-center justify-center gap-gutter-xs rounded px-gutter-md py-gutter-sm bg-dark-surface-container/75 backdrop-blur-sm text-dark-on-surface border border-dark-outline-variant/60 hover:bg-dark-surface-container-high transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    format_list_numbered
                  </span>
                  <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
                    من البداية
                  </span>
                </button>
                <button type={'button'} aria-pressed={'true'} className="flex items-center justify-center gap-gutter-xs rounded px-gutter-md py-gutter-sm bg-dark-primary text-dark-on-primary border border-dark-primary transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    shuffle
                  </span>
                  <span className="font-label text-label-sm" data-design-text-token={'label-sm'}>
                    بشكل عشوائي
                  </span>
                </button>
              </div>
            </div>
            {/* وقت الإرسال */}
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor={'hadith-time'} className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                وقت الإرسال اليومي
              </label>
              <div className="flex items-center gap-gutter-sm">
                <input id={'hadith-time'} type={'time'} defaultValue={'20:00'} dir={'ltr'} className="flex-1 rounded bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 px-gutter-md py-gutter-sm font-mono text-mono-sm text-dark-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-dark-primary focus:border-dark-primary" />
                <span className="font-label text-label-sm text-dark-on-surface-variant bg-dark-surface-container/75 backdrop-blur-sm px-gutter-md py-gutter-sm rounded border border-dark-outline-variant/60 shrink-0" data-design-text-token={'label-sm'}>
                  مساءً
                </span>
              </div>
            </div>
            {/* معاينة الحديث */}
            <div className="rounded bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 p-gutter-md flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm text-dark-secondary" data-design-text-token={'label-sm'}>
                  نموذج التذكير
                </span>
                <span id={'hadith-preview-source'} className="font-label text-label-sm text-dark-on-surface-variant" data-design-text-token={'label-sm'}>
                  نهج البلاغة
                </span>
              </div>
              <p id={'hadith-preview-text'} className="font-body text-body-md text-dark-on-surface text-pretty" data-design-text-token={'body-md'}>
                قال الإمام علي عليه السلام: «قيمة كلّ امرئٍ ما يُحسنه».
              </p>
            </div>
          </div>
        </section>
        {/* Section 3: متابعة الصلاة (بعد الأذان بـ ١٥ دقيقة) */}
        <section aria-label={'متابعة الصلاة'} className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between px-gutter-xs">
            <div className="flex flex-col">
              <h2 className="font-headline text-headline-md text-dark-on-surface" data-design-text-token={'headline-md'}>
                متابعة الصلاة
              </h2>
              <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                إشعار بعد الأذان بـ ١٥ دقيقة
              </span>
            </div>
            <button type={'button'} role={'switch'} aria-checked={'true'} aria-label={'تفعيل متابعة الصلاة'} className="inline-flex items-center w-12 h-7 rounded-full bg-dark-primary p-gutter-xs transition-colors duration-state-change shrink-0">
              <span className="w-5 h-5 rounded-full bg-light-on-primary shadow-sm">
              </span>
            </button>
          </div>
          <div className="rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-md">
            {/* مهلة الإشعار بعد الأذان */}
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                وقت إرسال الإشعار بعد الأذان
              </span>
              <div className="grid grid-cols-3 gap-gutter-sm" role={'group'} aria-label={'وقت إرسال إشعار متابعة الصلاة'}>
                <button type={'button'} aria-pressed={'false'} className="rounded px-gutter-sm py-gutter-sm bg-dark-surface-container/75 backdrop-blur-sm text-dark-on-surface border border-dark-outline-variant/60 font-label text-label-sm hover:bg-dark-surface-container-high transition-colors duration-state-change">
                  ١٠ دقائق
                </button>
                <button type={'button'} aria-pressed={'true'} className="rounded px-gutter-sm py-gutter-sm bg-dark-primary text-dark-on-primary border border-dark-primary font-label text-label-sm transition-colors duration-state-change">
                  ١٥ دقيقة
                </button>
                <button type={'button'} aria-pressed={'false'} className="rounded px-gutter-sm py-gutter-sm bg-dark-surface-container/75 backdrop-blur-sm text-dark-on-surface border border-dark-outline-variant/60 font-label text-label-sm hover:bg-dark-surface-container-high transition-colors duration-state-change">
                  ٢٠ دقيقة
                </button>
              </div>
            </div>
            {/* محاكاة الإشعار التفاعلي */}
            <div className="rounded-md bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-xs">
                  <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden={'true'}>
                    notifications_active
                  </span>
                  <span className="font-label text-label-sm text-dark-primary" data-design-text-token={'label-sm'}>
                    معاينة الإشعار · صلاة الظهر
                  </span>
                </div>
                <span className="font-mono text-mono-sm text-dark-on-surface-variant tabular-nums" data-design-text-token={'mono-sm'}>
                  بعد ١٥ د
                </span>
              </div>
              <p className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                هل صليت الظهر اليوم؟
              </p>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <button type={'button'} id={'prayer-yes-btn'} className="flex items-center justify-center gap-gutter-xs rounded px-gutter-md py-gutter-sm bg-dark-primary text-dark-on-primary font-label text-label-sm hover:bg-dark-primary-container transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    check
                  </span>
                  <span>
                    نعم، صليت
                  </span>
                </button>
                <button type={'button'} id={'prayer-no-btn'} className="flex items-center justify-center gap-gutter-xs rounded px-gutter-md py-gutter-sm bg-dark-error-container text-dark-on-error-container border border-dark-outline-variant font-label text-label-sm hover:bg-dark-error hover:text-light-on-error transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    close
                  </span>
                  <span>
                    لا، لم أصلِّ
                  </span>
                </button>
              </div>
              <div id={'prayer-followup-feedback'} className="rounded bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
                <span id={'prayer-followup-status'} className="font-body text-body-md text-dark-on-surface-variant">
                  عند الضغط على «لا» تُضاف صلاة آلياً إلى حاسبة القضاء
                </span>
                <span id={'qada-count-badge'} className="font-mono text-mono-sm text-dark-error tabular-nums shrink-0">
                  القضاء: ٠
                </span>
              </div>
            </div>
            <a href={'#/s/page_36'} className="flex items-center justify-between rounded bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 px-gutter-md py-gutter-sm hover:bg-dark-surface-container-high transition-colors duration-state-change">
              <span className="font-label text-label-sm text-dark-primary" data-design-text-token={'label-sm'}>
                الربط الآلي مع حاسبة قضاء الصلوات
              </span>
              <span className="material-symbols-outlined text-dark-primary text-title-md" aria-hidden={'true'}>
                chevron_left
              </span>
            </a>
          </div>
        </section>
        {/* Section 4: تعقيبات الصلوات */}
        <section aria-label={'تعقيبات الصلوات'} className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between px-gutter-xs">
            <h2 className="font-headline text-headline-md text-dark-on-surface" data-design-text-token={'headline-md'}>
              تعقيبات الصلوات
            </h2>
            <button type={'button'} role={'switch'} aria-checked={'true'} aria-label={'تفعيل تذكير تعقيبات الصلوات'} className="inline-flex items-center w-12 h-7 rounded-full bg-dark-primary p-gutter-xs transition-colors duration-state-change shrink-0">
              <span className="w-5 h-5 rounded-full bg-light-on-primary shadow-sm">
              </span>
            </button>
          </div>
          <div className="rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                الصلوات المشمولة بالتذكير
              </span>
              <div className="grid grid-cols-3 gap-gutter-sm">
                <button type={'button'} data-chip-toggle={'true'} aria-pressed={'true'} className="rounded px-gutter-sm py-gutter-sm bg-dark-primary text-dark-on-primary border border-dark-primary font-label text-label-sm transition-colors duration-state-change">
                  الفجر
                </button>
                <button type={'button'} data-chip-toggle={'true'} aria-pressed={'true'} className="rounded px-gutter-sm py-gutter-sm bg-dark-primary text-dark-on-primary border border-dark-primary font-label text-label-sm transition-colors duration-state-change">
                  الظهرين
                </button>
                <button type={'button'} data-chip-toggle={'true'} aria-pressed={'true'} className="rounded px-gutter-sm py-gutter-sm bg-dark-primary text-dark-on-primary border border-dark-primary font-label text-label-sm transition-colors duration-state-change">
                  العشاءين
                </button>
              </div>
            </div>
            <div className="rounded bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 p-gutter-md flex items-center justify-between gap-gutter-sm">
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  تسبيح الزهراء (ع) والتعقيب المشترك
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                  يُرسل بعد الأذان بـ ١٠ دقائق
                </span>
              </div>
              <span className="material-symbols-outlined text-dark-primary text-title-md shrink-0" aria-hidden={'true'}>
                auto_awesome
              </span>
            </div>
          </div>
        </section>
        {/* Section 5: التقويم والأحداث اليومية */}
        <section aria-label={'التقويم والأحداث اليومية'} className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between px-gutter-xs">
            <h2 className="font-headline text-headline-md text-dark-on-surface" data-design-text-token={'headline-md'}>
              التقويم والأحداث اليومية
            </h2>
            <button type={'button'} role={'switch'} aria-checked={'true'} aria-label={'تفعيل تذكير التقويم والأحداث اليومية'} className="inline-flex items-center w-12 h-7 rounded-full bg-dark-primary p-gutter-xs transition-colors duration-state-change shrink-0">
              <span className="w-5 h-5 rounded-full bg-light-on-primary shadow-sm">
              </span>
            </button>
          </div>
          <div className="rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                الأحداث والمستحبات اليومية
              </span>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <button type={'button'} data-chip-toggle={'true'} aria-pressed={'true'} className="flex items-center justify-center gap-gutter-xs rounded px-gutter-sm py-gutter-sm bg-dark-primary text-dark-on-primary border border-dark-primary font-label text-label-sm transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    content_cut
                  </span>
                  <span>
                    قص الأظافر
                  </span>
                </button>
                <button type={'button'} data-chip-toggle={'true'} aria-pressed={'true'} className="flex items-center justify-center gap-gutter-xs rounded px-gutter-sm py-gutter-sm bg-dark-primary text-dark-on-primary border border-dark-primary font-label text-label-sm transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    event_note
                  </span>
                  <span>
                    مستحبات اليوم
                  </span>
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor={'calendar-time'} className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                وقت تذكير التقويم اليومي
              </label>
              <div className="flex items-center gap-gutter-sm">
                <input id={'calendar-time'} type={'time'} defaultValue={'08:00'} dir={'ltr'} className="flex-1 rounded bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 px-gutter-md py-gutter-sm font-mono text-mono-sm text-dark-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-dark-primary focus:border-dark-primary" />
                <span className="font-label text-label-sm text-dark-on-surface-variant bg-dark-surface-container/75 backdrop-blur-sm px-gutter-md py-gutter-sm rounded border border-dark-outline-variant/60 shrink-0" data-design-text-token={'label-sm'}>
                  صباحاً
                </span>
              </div>
            </div>
            <div className="rounded bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-dark-secondary" data-design-text-token={'label-sm'}>
                تنبيه التقويم لليوم
              </span>
              <p className="font-body text-body-md text-dark-on-surface" data-design-text-token={'body-md'}>
                يُستحب اليوم قص الأظافر وإخراج الصدقة، ويُراعى تجنّب السفر غير الضروري عند القمر في العقرب.
              </p>
            </div>
          </div>
        </section>
        {/* Section 6: الأدعية والزيارات */}
        <section aria-label={'الأدعية والزيارات'} className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between px-gutter-xs">
            <h2 className="font-headline text-headline-md text-dark-on-surface" data-design-text-token={'headline-md'}>
              الأدعية والزيارات
            </h2>
            <button type={'button'} role={'switch'} aria-checked={'true'} aria-label={'تفعيل تذكير الأدعية والزيارات'} className="inline-flex items-center w-12 h-7 rounded-full bg-dark-primary p-gutter-xs transition-colors duration-state-change shrink-0">
              <span className="w-5 h-5 rounded-full bg-light-on-primary shadow-sm">
              </span>
            </button>
          </div>
          <div className="rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
              اختر الأدعية والزيارات للتذكير التلقائي
            </span>
            <div className="grid grid-cols-2 gap-gutter-sm">
              <button type={'button'} data-chip-toggle={'true'} aria-pressed={'true'} className="rounded px-gutter-sm py-gutter-sm bg-dark-primary text-dark-on-primary border border-dark-primary font-label text-label-sm transition-colors duration-state-change">
                دعاء العهد (صباحاً)
              </button>
              <button type={'button'} data-chip-toggle={'true'} aria-pressed={'true'} className="rounded px-gutter-sm py-gutter-sm bg-dark-primary text-dark-on-primary border border-dark-primary font-label text-label-sm transition-colors duration-state-change">
                زيارة عاشوراء
              </button>
              <button type={'button'} data-chip-toggle={'true'} aria-pressed={'true'} className="rounded px-gutter-sm py-gutter-sm bg-dark-primary text-dark-on-primary border border-dark-primary font-label text-label-sm transition-colors duration-state-change">
                دعاء كميل (ليلة الجمعة)
              </button>
              <button type={'button'} data-chip-toggle={'true'} aria-pressed={'false'} className="rounded px-gutter-sm py-gutter-sm bg-dark-surface-container/75 backdrop-blur-sm text-dark-on-surface border border-dark-outline-variant/60 font-label text-label-sm hover:bg-dark-surface-container-high transition-colors duration-state-change">
                دعاء التوسل (الأربعاء)
              </button>
              <button type={'button'} data-chip-toggle={'true'} aria-pressed={'true'} className="rounded px-gutter-sm py-gutter-sm bg-dark-primary text-dark-on-primary border border-dark-primary font-label text-label-sm transition-colors duration-state-change">
                دعاء الندبة (الجمعة)
              </button>
              <button type={'button'} data-chip-toggle={'true'} aria-pressed={'false'} className="rounded px-gutter-sm py-gutter-sm bg-dark-surface-container/75 backdrop-blur-sm text-dark-on-surface border border-dark-outline-variant/60 font-label text-label-sm hover:bg-dark-surface-container-high transition-colors duration-state-change">
                زيارة آل يس
              </button>
            </div>
          </div>
        </section>
        {/* Section 7: المناسبات الدينية (عشية اليوم أو الليلة) */}
        <section aria-label={'المناسبات الدينية'} className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between px-gutter-xs">
            <h2 className="font-headline text-headline-md text-dark-on-surface" data-design-text-token={'headline-md'}>
              المناسبات الدينية
            </h2>
            <button type={'button'} role={'switch'} aria-checked={'true'} aria-label={'تفعيل تذكير المناسبات'} className="inline-flex items-center w-12 h-7 rounded-full bg-dark-primary p-gutter-xs transition-colors duration-state-change shrink-0">
              <span className="w-5 h-5 rounded-full bg-light-on-primary shadow-sm">
              </span>
            </button>
          </div>
          <div className="rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                توقيت التذكير بالمناسبة
              </span>
              <div className="grid grid-cols-2 gap-gutter-sm" role={'group'} aria-label={'توقيت تذكير المناسبات'}>
                <button type={'button'} aria-pressed={'true'} className="flex items-center justify-center gap-gutter-xs rounded px-gutter-sm py-gutter-sm bg-dark-primary text-dark-on-primary border border-dark-primary font-label text-label-sm transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    nights_stay
                  </span>
                  <span>
                    عشية اليوم (قبل بيوم)
                  </span>
                </button>
                <button type={'button'} aria-pressed={'false'} className="flex items-center justify-center gap-gutter-xs rounded px-gutter-sm py-gutter-sm bg-dark-surface-container/75 backdrop-blur-sm text-dark-on-surface border border-dark-outline-variant/60 font-label text-label-sm hover:bg-dark-surface-container-high transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    bedtime
                  </span>
                  <span>
                    في ليلة المناسبة
                  </span>
                </button>
              </div>
            </div>
            <div className="rounded bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 p-gutter-md flex flex-col gap-gutter-xs">
              <span id={'occasion-preview-title'} className="font-label text-label-sm text-dark-secondary" data-design-text-token={'label-sm'}>
                تذكير عشية اليوم المحدد
              </span>
              <p id={'occasion-preview-text'} className="font-body text-body-md text-dark-on-surface" data-design-text-token={'body-md'}>
                غداً: ذكرى ولادة أو شهادة من المناسبات الإسلامية · راجع أعمال الليلة المخصوصة.
              </p>
            </div>
          </div>
        </section>
        {/* Save Button */}
        <div className="pt-gutter-sm">
          {/* COMPONENT: button-with-icon */}
          <button id={'save-reminders-btn'} data-component-id={'button-with-icon'} data-component-type={'button'} data-component-variant={'with-icon'} type={'button'} className="w-full inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-lg py-gutter-md bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-state-change ease-state-change">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              check_circle
            </span>
            <span id={'save-reminders-label'} className="font-label text-label-lg" data-design-text-token={'label-lg'}>
              حفظ إعدادات التذكير
            </span>
          </button>
        </div>
      </main>
    </div>
    </>
  );
}
