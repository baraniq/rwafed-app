// @ts-nocheck
// منقول حرفيًا من الستيتش: _71\code.html
// صنف <body> الأصلي: bg-dark-surface text-dark-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var adhanToggle = document.getElementById('adhan-toggle');
      var adhanKnob = document.getElementById('adhan-toggle-knob');
      var adhanOn = true;

      adhanToggle.addEventListener('click', function () {
        adhanOn = !adhanOn;
        adhanToggle.setAttribute('aria-checked', String(adhanOn));
        if (adhanOn) {
          adhanToggle.classList.remove('bg-dark-surface-container-high');
          adhanToggle.classList.add('bg-dark-primary');
          adhanKnob.classList.remove('translate-x-0');
          adhanKnob.classList.add('-translate-x-5');
        } else {
          adhanToggle.classList.remove('bg-dark-primary');
          adhanToggle.classList.add('bg-dark-surface-container-high');
          adhanKnob.classList.remove('-translate-x-5');
          adhanKnob.classList.add('translate-x-0');
        }
      });

      var sectionToggle = document.getElementById('prayer-section-toggle');
      var sectionCard = document.getElementById('prayer-items-card');
      var sectionChevron = document.getElementById('prayer-section-chevron');

      sectionToggle.addEventListener('click', function () {
        var hidden = sectionCard.classList.contains('hidden');
        if (hidden) {
          sectionCard.classList.remove('hidden');
          sectionToggle.setAttribute('aria-expanded', 'true');
          sectionChevron.style.transform = 'rotate(0deg)';
        } else {
          sectionCard.classList.add('hidden');
          sectionToggle.setAttribute('aria-expanded', 'false');
          sectionChevron.style.transform = 'rotate(90deg)';
        }
      });
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function Prayer() {
  useEffect(runStitch, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-dark-surface-container-lowest via-dark-background to-dark-primary-container/25 flex flex-col justify-between pb-10">
      <div>
        {/* Contextual Detail Header */}
        <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-dark-outline-variant bg-dark-surface/75 backdrop-blur-md sticky top-0 z-10">
          <a href={'#/more'} aria-label={'العودة إلى المزيد'} className="inline-flex items-center justify-center w-10 h-10 rounded bg-dark-surface-container-low/75 backdrop-blur-md text-dark-on-surface border border-dark-outline-variant/60 hover:bg-dark-surface-container transition-colors duration-state-change ease-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_forward
            </span>
          </a>
          <h1 className="font-headline text-headline-md text-dark-on-surface" data-design-text-token={'headline-md'}>
            الصلاة
          </h1>
          <div className="w-10 h-10 shrink-0" aria-hidden={'true'}>
          </div>
        </header>
        <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
          {/* Card 1: منبه الأذان */}
          <section aria-label={'منبه الأذان'} className="flex flex-col gap-gutter-sm">
            <article className="bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 border-t-4 border-t-dark-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-start justify-between gap-gutter-md">
                <div className="flex items-start gap-gutter-md min-w-0">
                  <span className="w-10 h-10 rounded-full bg-dark-surface-variant text-dark-primary flex items-center justify-center shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                      notifications_active
                    </span>
                  </span>
                  <div className="flex flex-col gap-gutter-xs min-w-0">
                    <h2 className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                      منبه الأذان
                    </h2>
                    <p className="font-body text-body-md text-dark-on-surface-variant leading-relaxed" data-design-text-token={'body-md'}>
                      رنين الأذان في أوقات الصلاة فوق التطبيقات وعند قفل الشاشة
                    </p>
                  </div>
                </div>
                {/* Toggle Switch */}
                <button id={'adhan-toggle'} type={'button'} role={'switch'} aria-checked={'true'} aria-label={'تفعيل منبه الأذان'} className="relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-dark-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary">
                  <span id={'adhan-toggle-knob'} className="pointer-events-none inline-block h-6 w-6 transform rounded-full bg-light-on-primary transition-transform duration-state-change ease-state-change -translate-x-5">
                  </span>
                </button>
              </div>
              {/* Inner Link to AdhanSound.html */}
              <a href={'#/s/AdhanSound'} className="w-full bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 rounded-md px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm hover:bg-dark-surface-container-high transition-colors duration-state-change ease-state-change">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  صوت الأذان
                </span>
                <div className="flex items-center gap-gutter-xs">
                  <span className="font-label text-label-lg text-dark-primary" data-design-text-token={'label-lg'}>
                    الأذان الرابع
                  </span>
                  <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md" aria-hidden={'true'}>
                    chevron_left
                  </span>
                </div>
              </a>
            </article>
            <p className="font-body text-body-md text-dark-on-surface-variant px-gutter-xs" data-design-text-token={'body-md'}>
              فعّل المنبّه واختر المؤذّن واستمع إليه قبل اعتماده.
            </p>
          </section>
          {/* Section 2: الصلاة */}
          <section aria-label={'أدوات الصلاة'} className="flex flex-col gap-gutter-sm">
            <button id={'prayer-section-toggle'} type={'button'} aria-expanded={'true'} aria-controls={'prayer-items-card'} className="w-full px-gutter-xs py-gutter-xs flex items-center justify-between gap-gutter-sm text-right">
              <h2 className="font-headline text-headline-md text-dark-on-surface" data-design-text-token={'headline-md'}>
                الصلاة
              </h2>
              <span id={'prayer-section-chevron'} className="material-symbols-outlined text-dark-on-surface-variant text-title-md transition-transform duration-state-change" aria-hidden={'true'}>
                expand_more
              </span>
            </button>
            <div id={'prayer-items-card'} className="bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-lg divide-y divide-dark-outline-variant overflow-hidden">
              {/* Item 1: القبلة والموقع */}
              <a href={'#/s/QiblaLocation'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm transition-colors duration-state-change ease-state-change">
                <div className="flex items-center gap-gutter-md min-w-0">
                  <span className="w-11 h-11 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-primary border border-dark-outline-variant/60 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden={'true'}>
                      explore
                    </span>
                  </span>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                      القبلة والموقع
                    </span>
                    <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                      بوصلة دقيقة، ووضع الشمس للأجهزة بلا بوصلة
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                  chevron_left
                </span>
              </a>
              {/* Item 2: تعقيبات الصلاة */}
              <a href={'#/taqeeb'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm transition-colors duration-state-change ease-state-change">
                <div className="flex items-center gap-gutter-md min-w-0">
                  <span className="w-11 h-11 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-primary border border-dark-outline-variant/60 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden={'true'}>
                      auto_stories
                    </span>
                  </span>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                      تعقيبات الصلاة
                    </span>
                    <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                      تعقيب الفريضة والمسبحة وتسبيح الزهراء (ع)
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                  chevron_left
                </span>
              </a>
              {/* Item 3: المسبحة */}
              <a href={'#/s/Tasbih'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm transition-colors duration-state-change ease-state-change">
                <div className="flex items-center gap-gutter-md min-w-0">
                  <span className="w-11 h-11 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-secondary border border-dark-outline-variant/60 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden={'true'}>
                      pin
                    </span>
                  </span>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                      المسبحة
                    </span>
                    <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                      تسبيح الزهراء (ع) والأذكار بعدّاد
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                  chevron_left
                </span>
              </a>
              {/* Item 4: نظام الأوقات */}
              <a href={'#/s/PrayerTimesSystem'} className="p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-dark-surface-container/75 backdrop-blur-sm transition-colors duration-state-change ease-state-change">
                <div className="flex items-center gap-gutter-md min-w-0">
                  <span className="w-11 h-11 rounded-full bg-dark-surface-container/75 backdrop-blur-sm text-dark-primary border border-dark-outline-variant/60 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden={'true'}>
                      schedule
                    </span>
                  </span>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                      نظام الأوقات (الطريقة تلقائية حسب موقعك)
                    </span>
                    <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                      ثلاثة أوقات أو خمسة • الاحتياط بالدقائق
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-dark-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                  chevron_left
                </span>
              </a>
            </div>
          </section>
        </main>
      </div>
    </div>
    </>
  );
}
