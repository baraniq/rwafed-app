// @ts-nocheck
// منقول حرفيًا من الستيتش: _76\code.html
// صنف <body> الأصلي: bg-dark-surface text-dark-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { setPrayerBg } from '../../lib/store';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var previewCard = document.getElementById('prayer-preview-card');
      var previewImg = document.getElementById('preview-bg-img');
      var pill = document.getElementById('bg-mode-pill');
      var pending = null; // الصورة المختارة (data URL) بانتظار «حفظ»
      var stops = { emerald: ['#004337', '#0F5C4D', '#1C1C19'], gold: ['#7B5800', '#4E342E', '#1C1C19'], night: ['#131411', '#1F2A26', '#00382D'] };
      function gradToDataUrl(key) { var c = document.createElement('canvas'); c.width = 720; c.height = 720; var x = c.getContext('2d'); var g = x.createLinearGradient(0, 0, 720, 720); g.addColorStop(0, stops[key][0]); g.addColorStop(0.6, stops[key][1]); g.addColorStop(1, stops[key][2]); x.fillStyle = g; x.fillRect(0, 0, 720, 720); return c.toDataURL('image/jpeg', 0.85); }
      var gradients = {
        emerald: 'linear-gradient(135deg, #004337 0%, #0F5C4D 60%, #1C1C19 100%)',
        gold: 'linear-gradient(135deg, #7B5800 0%, #4E342E 60%, #1C1C19 100%)',
        night: 'linear-gradient(135deg, #131411 0%, #1F2A26 60%, #00382D 100%)'
      };

      document.querySelectorAll('.preset-card-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var key = btn.getAttribute('data-bg');
          var lbl = btn.getAttribute('data-label');
          document.querySelectorAll('.preset-card-btn').forEach(function (b) {
            var active = b === btn;
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
            b.className = active
              ? 'preset-card-btn min-w-0 rounded-md bg-dark-surface-container-low border-2 border-dark-primary p-gutter-sm flex flex-col items-center gap-gutter-xs transition-colors duration-state-change'
              : 'preset-card-btn min-w-0 rounded-md bg-dark-surface-container border border-dark-outline-variant p-gutter-sm flex flex-col items-center gap-gutter-xs hover:bg-dark-surface-container-high transition-colors duration-state-change';
            var textEl = b.querySelector('span:last-child');
            if (textEl) {
              textEl.classList.toggle('text-dark-primary', active);
              textEl.classList.toggle('text-dark-on-surface', !active);
            }
          });
          pending = stops[key] ? gradToDataUrl(key) : null;
          if (previewImg) previewImg.classList.add('hidden');
          if (previewCard && gradients[key]) {
            previewCard.style.backgroundImage = gradients[key];
          }
          if (pill && lbl) pill.textContent = lbl;
        });
      });

      var fileInput = document.getElementById('bg-file-input');
      var imgStatus = document.getElementById('custom-img-status');
      if (fileInput) {
        fileInput.addEventListener('change', function (e) {
          var file = e.target.files && e.target.files[0];
          if (!file) return;
          var url = URL.createObjectURL(file);
          var im = new Image();
          im.onload = function () {
            var max = 720, k = Math.min(1, max / Math.max(im.width, im.height));
            var c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
            c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
            pending = c.toDataURL('image/jpeg', 0.82);
            URL.revokeObjectURL(url);
            if (previewImg) { previewImg.src = pending; previewImg.classList.remove('hidden'); }
            if (pill) pill.textContent = 'صورة مخصّصة';
            if (imgStatus) imgStatus.textContent = 'تم تحديد: ' + file.name;
          };
          im.onerror = function () { if (imgStatus) imgStatus.textContent = 'تعذّر قراءة الصورة'; };
          im.src = url;
          e.target.value = '';
        });
      }

      var scrimSlider = document.getElementById('scrim-slider');
      var scrimVal = document.getElementById('scrim-val-label');
      var scrimLayer = document.getElementById('preview-scrim');
      if (scrimSlider && scrimVal && scrimLayer) {
        scrimSlider.addEventListener('input', function () {
          var v = Number(scrimSlider.value);
          scrimVal.textContent = v + '%';
          scrimLayer.style.backgroundColor = 'rgba(0,0,0,' + (v / 100).toFixed(2) + ')';
        });
      }

      var glassToggle = document.getElementById('glass-bar-toggle');
      var glassBar = document.getElementById('preview-glass-bar');
      if (glassToggle && glassBar) {
        glassToggle.addEventListener('click', function () {
          var isOn = glassToggle.getAttribute('aria-checked') === 'true';
          var next = !isOn;
          glassToggle.setAttribute('aria-checked', next ? 'true' : 'false');
          var knob = glassToggle.querySelector('span');
          if (next) {
            glassToggle.classList.remove('bg-dark-surface-container-highest', 'border', 'border-dark-outline-variant', 'justify-end');
            glassToggle.classList.add('bg-dark-primary', 'justify-start');
            if (knob) {
              knob.classList.remove('bg-light-on-surface');
              knob.classList.add('bg-light-on-primary');
            }
            glassBar.classList.add('bg-white/15', 'backdrop-blur-md', 'border', 'border-white/20');
          } else {
            glassToggle.classList.remove('bg-dark-primary', 'justify-start');
            glassToggle.classList.add('bg-dark-surface-container-highest', 'border', 'border-dark-outline-variant', 'justify-end');
            if (knob) {
              knob.classList.remove('bg-light-on-primary');
              knob.classList.add('bg-light-on-surface');
            }
            glassBar.classList.remove('bg-white/15', 'backdrop-blur-md', 'border', 'border-white/20');
          }
        });
      }

      var saveBtn = document.getElementById('save-bg-btn');
      var saveLabel = document.getElementById('save-bg-label');
      if (saveBtn && saveLabel) {
        saveBtn.addEventListener('click', function () {
          if (pending) setPrayerBg(pending);
          saveLabel.textContent = pending ? 'تم حفظ خلفية بطاقة الصلاة' : 'اختر صورة أو نمطًا أولًا';
          setTimeout(function () {
            saveLabel.textContent = 'حفظ خلفية بطاقة الصلاة';
          }, 2200);
        });
      }
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function PrayerCardBg() {
  useEffect(runStitch, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-dark-surface-container-lowest via-dark-background to-dark-primary-container/25 flex flex-col pb-gutter-xl overflow-x-hidden">
      {/* Contextual Detail Header */}
      <header className="sticky top-0 z-20 px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-dark-outline-variant bg-dark-surface/75 backdrop-blur-md">
        <div className="flex items-center gap-gutter-sm min-w-0">
          {/* COMPONENT: button-icon */}
          <a href={'#/settings'} data-component-id={'button-icon'} data-component-type={'button'} data-component-variant={'icon'} aria-label={'العودة إلى الإعدادات'} className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-dark-surface-container-low/75 backdrop-blur-md text-dark-on-surface border border-dark-outline-variant/60 hover:bg-dark-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_forward
            </span>
          </a>
          <div className="flex flex-col min-w-0">
            <span className="font-label text-label-sm text-dark-secondary" data-design-text-token={'label-sm'}>
              الإعدادات · المظهر والعرض
            </span>
            <h1 className="font-headline text-headline-md text-dark-on-surface" data-design-text-token={'headline-md'}>
              خلفية بطاقة الصلاة
            </h1>
          </div>
        </div>
        <span id={'bg-mode-pill'} className="inline-flex items-center rounded-full px-gutter-md py-gutter-xs bg-dark-surface-variant text-dark-primary border border-dark-outline-variant font-label text-label-sm shrink-0" data-design-text-token={'label-sm'}>
          تدرج زمردي
        </span>
      </header>
      <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-xl">
        {/* Live Prayer Card Preview */}
        <section aria-label={'معاينة بطاقة الصلاة'} className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm text-dark-secondary px-gutter-xs" data-design-text-token={'label-sm'}>
            معاينة البطاقة في الشاشة الرئيسية
          </span>
          <div id={'prayer-preview-card'} className="relative min-h-[380px] rounded-lg overflow-hidden border border-dark-outline-variant flex flex-col justify-between bg-dark-surface-container-lowest text-dark-on-surface">
            <img id={'preview-bg-img'} src={'https://lh3.googleusercontent.com/aida/ALJJyrA4IjqcXm_9lzisga7s6478lj56xcDso3C6voym1ta7ItxhxenNzF7Db9_GECNa98KgUsPtTAlf2NtZeMSw0NQRqN0SZcZJ2yJUwjAvj3ca_FzB9AZRU8fJo6EaLRFIIZrmnsJT6RmEJH_r4mUl5Avak9O6cD8ffpCNn3ClkuimsVp-ur31T1GjKmw1E7ly8HsQ0YzWeBUP3LjfOsIwENoSc2cQLp0nMBinGpkbESHMQbxeWtQOyB1jxHYu'} alt={'صورة خلفية بطاقة الصلاة'} className="absolute inset-0 w-full h-full object-cover" />
            <div id={'preview-scrim'} className="absolute inset-0 pointer-events-none transition-opacity duration-state-change" style={{ background: 'linear-gradient(180deg, rgba(54,39,27,0.75) 0%, rgba(54,39,27,0.04) 34%, rgba(54,39,27,0.04) 62%, rgba(54,39,27,0.85) 100%)' }}>
            </div>
            {/* Top Compact Bar */}
            <div className="relative z-10 p-gutter-md flex items-center justify-between gap-gutter-sm">
              <div className="flex flex-col">
                <span className="font-title text-title-md text-dark-on-surface tabular-nums" data-design-text-token={'title-md'}>
                  ٢٩ جمادى الآخرة
                </span>
                <span className="font-label text-label-sm text-dark-on-primary-container" data-design-text-token={'label-sm'}>
                  النجف الأشرف
                </span>
              </div>
              <div className="rounded-full bg-dark-surface-container-lowest/90 border border-light-on-primary-container/40 px-gutter-md py-gutter-xs flex items-center gap-gutter-xs shrink-0">
                <span className="font-label text-label-sm text-dark-on-primary-container" data-design-text-token={'label-sm'}>
                  العشاءين
                </span>
                <span className="font-mono text-mono-sm text-dark-on-surface tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                  05:12
                </span>
                <span className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                  م
                </span>
              </div>
            </div>
            {/* Open Center Spacer to Showcase Full Image */}
            <div className="relative z-10 flex-1 min-h-[190px]" aria-hidden={'true'}>
            </div>
            {/* Bottom Compact Dock */}
            <div className="relative z-10 p-gutter-md">
              <div id={'preview-glass-bar'} className="rounded-md bg-dark-surface-container-lowest/85 border border-light-on-primary-container/30 px-gutter-md py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm tabular-nums" data-design-text-token={'label-sm'}>
                  الفجر ٠٥:١٤ ص
                </span>
                <span className="font-label text-label-sm tabular-nums" data-design-text-token={'label-sm'}>
                  الظهرين ١١:٥٥ ص
                </span>
                <span className="font-label text-label-sm tabular-nums" data-design-text-token={'label-sm'}>
                  العشاءين ٠٥:١٢ م
                </span>
              </div>
            </div>
          </div>
        </section>
        {/* Preset Gradients & Image Source */}
        <section aria-label={'اختيار الخلفية'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-dark-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            نمط الخلفية
          </h2>
          <div id={'bg-presets-grid'} className="grid grid-cols-3 gap-gutter-sm" role={'group'} aria-label={'خلفيات جاهزة'}>
            <button type={'button'} data-bg={'emerald'} data-label={'تدرج زمردي'} aria-pressed={'true'} className="preset-card-btn min-w-0 rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border-2 border-dark-primary p-gutter-sm flex flex-col items-center gap-gutter-xs transition-colors duration-state-change">
              <span className="w-full h-12 rounded" style={{ background: 'linear-gradient(135deg, #004337 0%, #0F5C4D 100%)' }}>
              </span>
              <span className="font-label text-label-sm text-dark-primary" data-design-text-token={'label-sm'}>
                تدرج زمردي
              </span>
            </button>
            <button type={'button'} data-bg={'gold'} data-label={'تدرج ذهبي'} aria-pressed={'false'} className="preset-card-btn min-w-0 rounded-md bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 p-gutter-sm flex flex-col items-center gap-gutter-xs hover:bg-dark-surface-container-high transition-colors duration-state-change">
              <span className="w-full h-12 rounded" style={{ background: 'linear-gradient(135deg, #7B5800 0%, #3E2723 100%)' }}>
              </span>
              <span className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                تدرج ذهبي
              </span>
            </button>
            <button type={'button'} data-bg={'night'} data-label={'ليلي هادئ'} aria-pressed={'false'} className="preset-card-btn min-w-0 rounded-md bg-dark-surface-container/75 backdrop-blur-sm border border-dark-outline-variant/60 p-gutter-sm flex flex-col items-center gap-gutter-xs hover:bg-dark-surface-container-high transition-colors duration-state-change">
              <span className="w-full h-12 rounded" style={{ background: 'linear-gradient(135deg, #131411 0%, #1F2A26 100%)' }}>
              </span>
              <span className="font-label text-label-sm text-dark-on-surface" data-design-text-token={'label-sm'}>
                ليلي هادئ
              </span>
            </button>
          </div>
          <div className="rounded-md bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 p-gutter-md flex items-center justify-between gap-gutter-md mt-gutter-xs">
            <div className="flex flex-col min-w-0 flex-1">
              <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                صورة من جهازك
              </span>
              <span id={'custom-img-status'} className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                اختر صورة مسجد أو منظر هادئ من المعرض
              </span>
            </div>
            <label className="cursor-pointer rounded px-gutter-md py-gutter-xs bg-dark-surface-variant text-dark-primary border border-dark-outline-variant font-label text-label-sm hover:bg-dark-surface-container-high transition-colors duration-state-change shrink-0">
              اختيار صورة
              <input type={'file'} id={'bg-file-input'} accept={'image/*'} className="hidden" />
            </label>
          </div>
        </section>
        {/* Scrim & Glass Controls */}
        <section aria-label={'تباين النص والتأثير'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-dark-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            التباين والزجاج
          </h2>
          <div className="bg-dark-surface-container-low/75 backdrop-blur-md border border-dark-outline-variant/60 rounded-md divide-y divide-dark-outline-variant">
            <div className="p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  عتامة التظليل لوضوح الأوقات
                </span>
                <span id={'scrim-val-label'} className="font-mono text-mono-sm text-dark-secondary tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                  30%
                </span>
              </div>
              <input type={'range'} id={'scrim-slider'} min={'10'} max={'75'} defaultValue={'30'} aria-label={'درجة عتامة التظليل'} className="w-full accent-dark-primary cursor-pointer" />
            </div>
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-title text-title-md text-dark-on-surface" data-design-text-token={'title-md'}>
                  شريط أوقات زجاجي
                </span>
                <span className="font-body text-body-md text-dark-on-surface-variant" data-design-text-token={'body-md'}>
                  تمويه شفاف خلف أوقات الصلاة أسفل البطاقة
                </span>
              </div>
              <button type={'button'} id={'glass-bar-toggle'} role={'switch'} aria-checked={'true'} aria-label={'شريط أوقات زجاجي'} className="w-12 h-7 rounded-full bg-dark-primary p-gutter-xs flex items-center justify-start shrink-0 transition-colors duration-state-change">
                <span className="w-5 h-5 rounded-full bg-light-on-primary">
                </span>
              </button>
            </div>
          </div>
        </section>
        {/* Save Button */}
        <div className="pt-gutter-xs">
          <button type={'button'} id={'save-bg-btn'} className="w-full inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-lg py-gutter-md bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-state-change">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              check_circle
            </span>
            <span id={'save-bg-label'} className="font-label text-label-lg" data-design-text-token={'label-lg'}>
              حفظ خلفية بطاقة الصلاة
            </span>
          </button>
        </div>
      </main>
    </div>
    </>
  );
}
