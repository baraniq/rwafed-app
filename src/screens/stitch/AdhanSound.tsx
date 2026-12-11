// @ts-nocheck
// منقول حرفيًا من الستيتش: _32\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { runAdhanSound } from '../../stitch/adhanSound';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var previewStatus = document.getElementById('adhan-preview-status');
      var activePreviewBtn = null;

      document.querySelectorAll('input[name="adhan-voice"]').forEach(function (radio) {
        radio.addEventListener('change', function () {
          previewStatus.textContent = 'المعتمد: ' + radio.value;
        });
      });

      document.querySelectorAll('.adhan-preview-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var name = btn.getAttribute('data-preview-adhan');
          var isPlaying = activePreviewBtn === btn;
          document.querySelectorAll('.adhan-preview-btn').forEach(function (b) {
            b.querySelector('.material-symbols-outlined').textContent = 'play_arrow';
            b.querySelector('span:last-child').textContent = 'استماع';
          });
          if (isPlaying) {
            activePreviewBtn = null;
            previewStatus.textContent = 'المعتمد: الأذان الرابع';
          } else {
            activePreviewBtn = btn;
            btn.querySelector('.material-symbols-outlined').textContent = 'stop';
            btn.querySelector('span:last-child').textContent = 'إيقاف';
            previewStatus.textContent = 'جارٍ الاستماع: ' + name;
          }
        });
      });

      document.getElementById('phone-adhan-file').addEventListener('change', function (e) {
        var file = e.target.files && e.target.files[0];
        if (file) {
          document.getElementById('phone-adhan-label').textContent = 'تم اختيار: ' + file.name;
          previewStatus.textContent = 'صوت من الهاتف';
        }
      });
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function AdhanSound() {
  useEffect(runAdhanSound, []);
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
            صوت الأذان والاستماع
          </h1>
          <div className="w-10 h-10 shrink-0" aria-hidden={'true'}>
          </div>
        </header>
        <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
          {/* Main Card: اختيار والاستماع لصوت الأذان */}
          <section aria-label={'اختيار صوت الأذان'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-t-4 border-t-light-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
              <div className="flex items-center gap-gutter-sm min-w-0">
                <span className="w-9 h-9 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    graphic_eq
                  </span>
                </span>
                <h2 className="font-title text-title-md text-light-on-surface truncate" data-design-text-token={'title-md'}>
                  أصوات المؤذّنين
                </h2>
              </div>
              <span id={'adhan-preview-status'} className="font-label text-label-sm text-light-primary shrink-0">
                المعتمد: الأذان الرابع
              </span>
            </header>
            <div className="flex flex-col divide-y divide-light-outline-variant">
              <div className="py-gutter-sm flex items-center justify-between gap-gutter-sm">
                <label className="flex items-center gap-gutter-sm cursor-pointer min-w-0 flex-1">
                  <input type={'radio'} name={'adhan-voice'} defaultValue={'الأذان الأول'} className="text-light-primary focus:ring-light-primary" />
                  <span className="font-body text-body-md text-light-on-surface truncate">
                    الأذان الأول — النجف الأشرف
                  </span>
                </label>
                <button type={'button'} data-preview-adhan={'الأذان الأول'} className="adhan-preview-btn inline-flex items-center gap-1 px-gutter-sm py-1 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-primary font-label text-label-sm hover:bg-light-surface-variant shrink-0">
                  <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                    play_arrow
                  </span>
                  <span>
                    استماع
                  </span>
                </button>
              </div>
              <div className="py-gutter-sm flex items-center justify-between gap-gutter-sm">
                <label className="flex items-center gap-gutter-sm cursor-pointer min-w-0 flex-1">
                  <input type={'radio'} name={'adhan-voice'} defaultValue={'الأذان الثاني'} className="text-light-primary focus:ring-light-primary" />
                  <span className="font-body text-body-md text-light-on-surface truncate">
                    الأذان الثاني — كربلاء المقدسة
                  </span>
                </label>
                <button type={'button'} data-preview-adhan={'الأذان الثاني'} className="adhan-preview-btn inline-flex items-center gap-1 px-gutter-sm py-1 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-primary font-label text-label-sm hover:bg-light-surface-variant shrink-0">
                  <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                    play_arrow
                  </span>
                  <span>
                    استماع
                  </span>
                </button>
              </div>
              <div className="py-gutter-sm flex items-center justify-between gap-gutter-sm">
                <label className="flex items-center gap-gutter-sm cursor-pointer min-w-0 flex-1">
                  <input type={'radio'} name={'adhan-voice'} defaultValue={'الأذان الثالث'} className="text-light-primary focus:ring-light-primary" />
                  <span className="font-body text-body-md text-light-on-surface truncate">
                    الأذان الثالث — الكاظمية
                  </span>
                </label>
                <button type={'button'} data-preview-adhan={'الأذان الثالث'} className="adhan-preview-btn inline-flex items-center gap-1 px-gutter-sm py-1 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-primary font-label text-label-sm hover:bg-light-surface-variant shrink-0">
                  <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                    play_arrow
                  </span>
                  <span>
                    استماع
                  </span>
                </button>
              </div>
              <div className="py-gutter-sm flex items-center justify-between gap-gutter-sm">
                <label className="flex items-center gap-gutter-sm cursor-pointer min-w-0 flex-1">
                  <input type={'radio'} name={'adhan-voice'} defaultValue={'الأذان الرابع'} defaultChecked className="text-light-primary focus:ring-light-primary" />
                  <span className="font-body text-body-md text-light-on-surface font-semibold truncate">
                    الأذان الرابع — ميثم التمار
                  </span>
                </label>
                <button type={'button'} data-preview-adhan={'الأذان الرابع'} className="adhan-preview-btn inline-flex items-center gap-1 px-gutter-sm py-1 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-primary font-label text-label-sm hover:bg-light-surface-variant shrink-0">
                  <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                    play_arrow
                  </span>
                  <span>
                    استماع
                  </span>
                </button>
              </div>
            </div>
          </section>
          {/* Card: خيار صوت من الهاتف */}
          <section aria-label={'اختيار صوت من الهاتف'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-9 h-9 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm text-light-secondary border border-light-outline-variant/60 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  library_music
                </span>
              </span>
              <div className="flex flex-col">
                <h2 className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  صوت من الهاتف
                </h2>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  استخدم ملفاً صوتياً محفوظاً على جهازك كمنبّه للأذان
                </span>
              </div>
            </div>
            <label htmlFor={'phone-adhan-file'} className="w-full inline-flex items-center justify-center gap-gutter-xs bg-light-surface-container-low/75 backdrop-blur-sm text-light-primary px-gutter-md py-gutter-md rounded border border-dashed border-light-outline-variant/60 hover:bg-light-surface-variant cursor-pointer transition-colors duration-state-change font-label text-label-lg">
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                upload_file
              </span>
              <span id={'phone-adhan-label'}>
                اختيار ملف صوتي من الهاتف
              </span>
            </label>
            <input id={'phone-adhan-file'} type={'file'} accept={'audio/*'} className="hidden" />
          </section>
          <a href={'#/s/Prayer'} className="w-full inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md rounded font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change">
            اعتماد الصوت والعودة
          </a>
        </main>
      </div>
    </div>
    </>
  );
}
