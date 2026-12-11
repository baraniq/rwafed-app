// @ts-nocheck
// منقول حرفيًا من الستيتش: _35\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
      function toAr(n) {
        return String(n).replace(/\d/g, function (d) { return ARABIC_DIGITS[Number(d)]; });
      }

      var mode = 'zahra';
      var count = 0;
      var countEl = document.getElementById('tasbih-count');
      var targetEl = document.getElementById('tasbih-target');
      var phaseEl = document.getElementById('tasbih-phase-label');

      function render() {
        if (mode === 'zahra') {
          var mod = count % 100;
          if (mod < 34) {
            phaseEl.textContent = 'الله أكبر (٣٤)';
            countEl.textContent = toAr(mod);
            targetEl.textContent = 'من ٣٤';
          } else if (mod < 67) {
            phaseEl.textContent = 'الحمد لله (٣٣)';
            countEl.textContent = toAr(mod - 34);
            targetEl.textContent = 'من ٣٣';
          } else {
            phaseEl.textContent = 'سبحان الله (٣٣)';
            countEl.textContent = toAr(mod - 67);
            targetEl.textContent = 'من ٣٣';
          }
        } else if (mode === 'istighfar') {
          phaseEl.textContent = 'أستغفر الله ربي وأتوب إليه';
          countEl.textContent = toAr(count % 70);
          targetEl.textContent = 'من ٧٠';
        } else {
          phaseEl.textContent = 'اللَّهُمَّ صلِّ على محمد وآل محمد';
          countEl.textContent = toAr(count % 100);
          targetEl.textContent = 'من ١٠٠';
        }
      }

      document.getElementById('tasbih-tap-btn').addEventListener('click', function () {
        count++;
        render();
      });

      document.getElementById('tasbih-reset-btn').addEventListener('click', function () {
        count = 0;
        render();
      });

      document.querySelectorAll('.dhikr-chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
          document.querySelectorAll('.dhikr-chip').forEach(function (c) {
            c.className = 'dhikr-chip px-gutter-md py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-sm';
          });
          chip.className = 'dhikr-chip px-gutter-md py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm';
          mode = chip.getAttribute('data-dhikr');
          count = 0;
          render();
        });
      });

      render();
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function Tasbih() {
  useEffect(runStitch, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 flex flex-col justify-between pb-10">
      <div>
        {/* Contextual Detail Header */}
        <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-light-outline-variant bg-light-surface/75 backdrop-blur-md sticky top-0 z-10">
          <a href={'#/s/Prayer'} aria-label={'العودة إلى الصلاة'} className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container-low transition-colors duration-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_forward
            </span>
          </a>
          <h1 className="font-headline text-headline-md text-light-on-surface truncate" data-design-text-token={'headline-md'}>
            المسبحة
          </h1>
          <button id={'tasbih-reset-btn'} type={'button'} aria-label={'تصفير العدّاد'} className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container-low shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              refresh
            </span>
          </button>
        </header>
        <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
          {/* Dhikr Selector */}
          <div className="flex flex-wrap gap-1.5 justify-center">
            <button type={'button'} data-dhikr={'zahra'} className="dhikr-chip px-gutter-md py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">
              تسبيح الزهراء (ع)
            </button>
            <button type={'button'} data-dhikr={'istighfar'} className="dhikr-chip px-gutter-md py-1 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm">
              الاستغفار (٧٠)
            </button>
            <button type={'button'} data-dhikr={'salawat'} className="dhikr-chip px-gutter-md py-1 rounded-full bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm">
              الصلوات (١٠٠)
            </button>
          </div>
          {/* Tasbih Counter Card */}
          <section aria-label={'عدّاد المسبحة'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-t-4 border-t-light-secondary rounded-lg p-gutter-xl flex flex-col items-center gap-gutter-lg text-center">
            <span id={'tasbih-phase-label'} className="font-headline text-headline-md text-light-secondary">
              الله أكبر (٣٤)
            </span>
            <button id={'tasbih-tap-btn'} type={'button'} aria-label={'اضغط للتسبيح'} className="w-40 h-40 rounded-full bg-light-primary text-light-on-primary border-4 border-light-secondary-container/70 flex flex-col items-center justify-center gap-1 hover:bg-light-primary-container active:scale-95 transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
              <span id={'tasbih-count'} className="font-mono text-display-lg tabular-nums">
                ٠
              </span>
              <span id={'tasbih-target'} className="font-label text-label-sm text-light-on-primary/80 tabular-nums">
                من ٣٤
              </span>
            </button>
            <p className="font-body text-body-md text-light-on-surface-variant">
              تسبيح الزهراء (ع): ٣٤ الله أكبر • ٣٣ الحمد لله • ٣٣ سبحان الله
            </p>
          </section>
        </main>
      </div>
    </div>
    </>
  );
}
