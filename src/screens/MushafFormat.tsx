// @ts-nocheck
// منقول حرفيًا من الستيتش: _51/code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';

// سكربت الستيتش (_51) كما هو، مع مسارات التطبيق
function runStitch() {
      var modeButtons = document.querySelectorAll('.reading-mode-btn');
      var closeLink = document.querySelector('a[href^="#/mushaf"]');

      function applyMode(mode) {
        try { localStorage.setItem('tarteel_mushaf_mode', mode); } catch (e) {}
        if (closeLink) closeLink.href = '#/mushaf';
        modeButtons.forEach(function (other) {
          var isTarget = other.getAttribute('data-mode') === mode;
          other.setAttribute('aria-checked', String(isTarget));
          other.classList.toggle('border-2', isTarget);
          other.classList.toggle('border-light-primary', isTarget);
          other.classList.toggle('bg-light-surface-container-lowest', isTarget);
          other.classList.toggle('border', !isTarget);
          other.classList.toggle('border-light-outline-variant', !isTarget);
          other.classList.toggle('bg-light-surface-container-low', !isTarget);
          var radioIcon = other.querySelector('.mode-radio');
          if (radioIcon) {
            radioIcon.textContent = isTarget ? 'radio_button_checked' : 'radio_button_unchecked';
            radioIcon.classList.toggle('text-light-primary', isTarget);
            radioIcon.classList.toggle('text-light-on-surface-variant', !isTarget);
          }
        });
      }

      modeButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          applyMode(btn.getAttribute('data-mode') || 'mushaf');
        });
      });

      try {
        var params = new URLSearchParams(window.location.search);
        var urlMode = params.get('mode');
        var saved = (urlMode === 'mushaf' || urlMode === 'text') ? urlMode : localStorage.getItem('tarteel_mushaf_mode');
        if (saved === 'mushaf' || saved === 'text') applyMode(saved);
      } catch (e) {}
    }

export default function MushafFormat() {
  useEffect(runStitch, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 relative flex flex-col justify-between">
      {/* Background Mushaf Page (partially visible above bottom sheet) */}
      <div aria-hidden={'true'} className="flex flex-col">
        <header className="px-page-margin pt-gutter-md pb-gutter-sm flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant bg-light-surface/75 backdrop-blur-md">
          <div className="flex items-center gap-gutter-xs">
            <span className="w-9 h-9 rounded flex items-center justify-center text-light-on-surface">
              <span className="material-symbols-outlined text-title-md">
                settings
              </span>
            </span>
            <span className="w-9 h-9 rounded flex items-center justify-center text-light-on-surface">
              <span className="material-symbols-outlined text-title-md">
                search
              </span>
            </span>
          </div>
          <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md px-gutter-md py-gutter-xs flex items-center gap-gutter-sm">
            <div className="flex flex-col">
              <span className="font-surah font-normal text-surah-md text-light-on-surface">
                سورة البقرة
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                صفحة ١٣ | جزء ١ | حزب ٢
              </span>
            </div>
            <span className="material-symbols-outlined text-light-secondary text-title-md" style={{ fontVariationSettings: '\'FILL\' 1' }}>
              bookmark
            </span>
          </div>
          <span className="w-9 h-9 rounded flex items-center justify-center text-light-on-surface">
            <span className="material-symbols-outlined text-title-md">
              menu
            </span>
          </span>
        </header>
        <div className="px-page-margin py-gutter-md bg-light-surface">
          <div className="p-gutter-sm">
            <p className="font-quran font-normal text-headline-md text-light-on-surface leading-loose text-justify">
              وَإِذْ أَخَذْنَا مِيثَ
              <span style={{ color: '#0369A1' }}>
                قَ
              </span>
              كُمْ لَا تَسْفِكُونَ دِمَ
              <span style={{ color: '#B91C1C' }}>
                آ
              </span>
              ءَكُمْ وَلَا تُ
              <span style={{ color: '#0369A1' }}>
                خْ
              </span>
              رِجُونَ أَ
              <span style={{ color: '#705A46' }}>
                نفُ
              </span>
              سَكُم
              <span style={{ color: '#705A46' }}>
                مِّن
              </span>
              دِيَ
              <span style={{ color: '#0369A1' }}>
                رِ
              </span>
              كُمْ ثُ
              <span style={{ color: '#705A46' }}>
                مَّ
              </span>
              أَ
              <span style={{ color: '#0369A1' }}>
                قْ
              </span>
              رَرْتُمْ وَأَ
              <span style={{ color: '#705A46' }}>
                نتُ
              </span>
              مْ تَشْهَدُ
              <span style={{ color: '#C2410C' }}>
                و
              </span>
              نَ
              <span className="relative inline-flex items-center justify-center w-8 h-8 align-middle text-light-on-surface">
                <svg viewBox={'0 0 36 36'} className="w-8 h-8" fill={'none'} stroke={'currentColor'} strokeWidth={'1.1'} strokeLinecap={'round'} strokeLinejoin={'round'}>
                  <path d={'M13.2 7.4 C15.2 5.4 16.8 3.6 18 1.8 C19.2 3.6 20.8 5.4 22.8 7.4'}>
                  </path>
                  <circle cx={'13'} cy={'5.2'} r={'0.9'} fill={'currentColor'} stroke={'none'}>
                  </circle>
                  <circle cx={'23'} cy={'5.2'} r={'0.9'} fill={'currentColor'} stroke={'none'}>
                  </circle>
                  <path d={'M29.2 16.4 C31.5 17.4 31.5 20.6 29.2 21.6'}>
                  </path>
                  <path d={'M6.8 16.4 C4.5 17.4 4.5 20.6 6.8 21.6'}>
                  </path>
                  <path d={'M16.2 30.1 Q18 33.6 19.8 30.1'}>
                  </path>
                  <circle cx={'18'} cy={'19'} r={'11.2'} className="fill-light-surface" strokeWidth={'1.15'}>
                  </circle>
                  <circle cx={'18'} cy={'19'} r={'9.2'} className="fill-light-surface" strokeWidth={'0.7'}>
                  </circle>
                </svg>
                <span className="absolute font-label text-label-sm leading-none text-light-on-surface tabular-nums">
                  ٨٤
                </span>
              </span>
              ثُ
              <span style={{ color: '#705A46' }}>
                مَّ
              </span>
              أَ
              <span style={{ color: '#705A46' }}>
                نتُ
              </span>
              مْ هَ
              <span style={{ color: '#B91C1C' }}>
                ٰٓ
              </span>
              ؤُلَ
              <span style={{ color: '#B91C1C' }}>
                آ
              </span>
              ءِ تَ
              <span style={{ color: '#0369A1' }}>
                قْ
              </span>
              تُلُونَ أَ
              <span style={{ color: '#705A46' }}>
                نفُ
              </span>
              سَكُمْ وَتُ
              <span style={{ color: '#0369A1' }}>
                خْ
              </span>
              رِجُونَ فَرِي
              <span style={{ color: '#705A46' }}>
                قًا مِّن
              </span>
              كُم
              <span style={{ color: '#705A46' }}>
                مِّن
              </span>
              دِيَ
              <span style={{ color: '#0369A1' }}>
                رِ
              </span>
              هِمْ تَظَ
              <span style={{ color: '#B91C1C' }}>
                ٰ
              </span>
              هَرُونَ عَلَيْهِم بِ
              <span style={{ color: '#475569' }}>
                ا
              </span>
              لْإِثْمِ وَ
              <span style={{ color: '#475569' }}>
                ا
              </span>
              لْعُدْوَ
              <span style={{ color: '#0369A1' }}>
                ا
              </span>
              نِ وَإِ
              <span style={{ color: '#705A46' }}>
                ن يَ
              </span>
              أْتُوكُمْ أُسَ
              <span style={{ color: '#B91C1C' }}>
                ٰ
              </span>
              رَىٰ تُفَ
              <span style={{ color: '#B91C1C' }}>
                ٰ
              </span>
              دُوهُمْ وَهُوَ مُحَ
              <span style={{ color: '#C2410C' }}>
                رَّ
              </span>
              مٌ عَلَيْكُمْ إِ
              <span style={{ color: '#0369A1' }}>
                خْ
              </span>
              رَاجُهُمْ
            </p>
          </div>
        </div>
      </div>
      {/* Scrim Overlay */}
      <div aria-hidden={'true'} className="fixed inset-0 z-10 w-full max-w-md mx-auto bg-light-on-surface/35">
      </div>
      {/* Bottom Sheet: تنسيق المصحف */}
      <section role={'dialog'} aria-modal={'true'} aria-labelledby={'sheet-title'} className="relative z-20 w-full bg-light-surface-container-lowest/75 backdrop-blur-md border-t border-light-outline-variant/60 rounded-t-xl px-page-margin pt-gutter-md pb-gutter-xl flex flex-col gap-gutter-lg">
        {/* Drag Handle & Sheet Header */}
        <div className="flex flex-col gap-gutter-sm">
          <div className="w-10 h-1 rounded-full bg-light-outline-variant mx-auto">
          </div>
          <div className="flex items-center justify-between gap-gutter-sm">
            <h1 id={'sheet-title'} className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
              تنسيق المصحف
            </h1>
            <a href={'#/mushaf'} aria-label={'إغلاق قائمة تنسيق المصحف'} className="w-9 h-9 rounded-full flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low/75 backdrop-blur-sm">
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                close
              </span>
            </a>
          </div>
        </div>
        {/* Mushaf Type & Script Selector Row */}
        <div className="flex flex-col gap-gutter-xs">
          <button type={'button'} className="w-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md px-gutter-md py-gutter-md flex items-center justify-between gap-gutter-md text-right hover:bg-light-surface-container">
            <div className="flex items-center gap-gutter-md min-w-0">
              <span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden={'true'}>
                menu_book
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  تنسيق المصحف وخطه
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant tabular-nums" data-design-text-token={'body-md'}>
                  المصحف المدني (١٤٠٥)
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-title-md text-light-on-surface-variant shrink-0" aria-hidden={'true'}>
              chevron_left
            </span>
          </button>
          <p className="font-label text-label-sm text-light-on-surface-variant px-gutter-xs" data-design-text-token={'label-sm'}>
            اختر المصحف الذي تود استخدامه
          </p>
        </div>
        {/* Reading Mode Radio Selection (اختر وضع القراءة) */}
        <div className="flex flex-col gap-gutter-sm">
          <h2 className="font-title text-title-md text-light-on-surface-variant px-gutter-xs" data-design-text-token={'title-md'}>
            اختر وضع القراءة
          </h2>
          <div role={'radiogroup'} aria-label={'اختر وضع القراءة'} className="flex flex-col gap-gutter-sm">
            {/* Option 1: Mushaf (Selected) */}
            <button type={'button'} role={'radio'} aria-checked={'true'} data-mode={'mushaf'} className="reading-mode-btn w-full bg-light-surface-container-lowest/75 backdrop-blur-md border-2 border-light-primary rounded-md px-gutter-md py-gutter-md flex items-center justify-between gap-gutter-md text-right">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden={'true'}>
                  auto_stories
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                    مصحف
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant tabular-nums" data-design-text-token={'body-md'}>
                    المصحف المدني (١٤٠٥)
                  </span>
                </div>
              </div>
              <span className="mode-radio material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden={'true'}>
                radio_button_checked
              </span>
            </button>
            {/* Option 2: Reflowable Quranic Text */}
            <button type={'button'} role={'radio'} aria-checked={'false'} data-mode={'text'} className="reading-mode-btn w-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md px-gutter-md py-gutter-md flex items-center justify-between gap-gutter-md text-right hover:bg-light-surface-container">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="material-symbols-outlined text-title-md text-light-on-surface-variant shrink-0" aria-hidden={'true'}>
                  article
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                    نص قرآني
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                    نص قرآني قابل لتغيير الحجم
                  </span>
                </div>
              </div>
              <span className="mode-radio material-symbols-outlined text-title-md text-light-on-surface-variant shrink-0" aria-hidden={'true'}>
                radio_button_unchecked
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}
