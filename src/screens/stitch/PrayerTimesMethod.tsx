// @ts-nocheck
// منقول حرفيًا من الستيتش: _36\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { prayerPrefs } from '../../lib/store';
import { prayerTimes } from '../../lib/prayer';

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

      var times5Btn = document.getElementById('times-mode-5');
      var times3Btn = document.getElementById('times-mode-3');
      var rowAsr = document.getElementById('row-asr');
      var rowIsha = document.getElementById('row-isha');

      times5Btn.addEventListener('click', function () {
        times5Btn.className = 'py-gutter-sm px-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg';
        times3Btn.className = 'py-gutter-sm px-gutter-sm rounded-full text-light-on-surface-variant font-label text-label-lg';
        rowAsr.classList.remove('hidden');
        rowIsha.classList.remove('hidden');
      });

      times3Btn.addEventListener('click', function () {
        times3Btn.className = 'py-gutter-sm px-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg';
        times5Btn.className = 'py-gutter-sm px-gutter-sm rounded-full text-light-on-surface-variant font-label text-label-lg';
        rowAsr.classList.add('hidden');
        rowIsha.classList.add('hidden');
      });

      var ihtiyat = prayerPrefs.get().ihtiyat != null ? prayerPrefs.get().ihtiyat : 2;
      var ihtiyatVal = document.getElementById('ihtiyat-val');
      document.getElementById('ihtiyat-dec').addEventListener('click', function () {
        if (ihtiyat > 0) { ihtiyat--; ihtiyatVal.textContent = (ihtiyat > 0 ? '+' : '') + toAr(ihtiyat) + ' د'; }
      });
      document.getElementById('ihtiyat-inc').addEventListener('click', function () {
        if (ihtiyat < 15) { ihtiyat++; ihtiyatVal.textContent = '+' + toAr(ihtiyat) + ' د'; }
      });
      // الأوقات بنظام ٢٤ ساعة كما في الستيتش، بالترتيب: الفجر، الظهر، العصر، المغرب، العشاء
      var T = prayerTimes(), K = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
      Array.prototype.forEach.call(rowAsr.parentElement.children, function (row, i) { var sp = row.querySelectorAll('.font-mono'); var el = sp[sp.length - 1]; var d = T[K[i]]; if (el && d) el.textContent = toAr(('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2)); });
      ihtiyatVal.textContent = (ihtiyat > 0 ? '+' : '') + toAr(ihtiyat) + ' د';
      times5Btn.addEventListener('click', function () { prayerPrefs.set({ system: 5 }); });
      times3Btn.addEventListener('click', function () { prayerPrefs.set({ system: 3 }); });
      document.getElementById('ihtiyat-dec').addEventListener('click', function () { prayerPrefs.set({ ihtiyat: ihtiyat }); });
      document.getElementById('ihtiyat-inc').addEventListener('click', function () { prayerPrefs.set({ ihtiyat: ihtiyat }); });
      if (prayerPrefs.get().system === 3) times3Btn.click();
    })();
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function PrayerTimesMethod() {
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
            نظام الأوقات
          </h1>
          <div className="w-10 h-10 shrink-0" aria-hidden={'true'}>
          </div>
        </header>
        <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
          {/* Main Card: نظام الأوقات */}
          <section aria-label={'إعدادات نظام الأوقات'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-t-4 border-t-light-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-9 h-9 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  schedule
                </span>
              </span>
              <div className="flex flex-col">
                <h2 className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  الطريقة التلقائية حسب موقعك
                </h2>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  مذهب أهل البيت (ع) • {prayerPrefs.get().city}
                </span>
              </div>
            </div>
            {/* 3 vs 5 times */}
            <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-full p-1 grid grid-cols-2 gap-1">
              <button type={'button'} id={'times-mode-5'} className="py-gutter-sm px-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-lg">
                خمسة أوقات
              </button>
              <button type={'button'} id={'times-mode-3'} className="py-gutter-sm px-gutter-sm rounded-full text-light-on-surface-variant font-label text-label-lg">
                ثلاثة أوقات
              </button>
            </div>
            {/* الاحتياط بالدقائق */}
            <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
              <span className="font-title text-title-md text-light-on-surface">
                الاحتياط بالدقائق
              </span>
              <div className="inline-flex items-center gap-gutter-sm">
                <button id={'ihtiyat-dec'} type={'button'} aria-label={'إنقاص دقيقة'} className="w-9 h-9 rounded bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-title text-title-md flex items-center justify-center hover:bg-light-surface-variant">
                  −
                </button>
                <span id={'ihtiyat-val'} className="font-mono text-label-lg text-light-primary tabular-nums min-w-14 text-center">
                  +٢ د
                </span>
                <button id={'ihtiyat-inc'} type={'button'} aria-label={'زيادة دقيقة'} className="w-9 h-9 rounded bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-on-surface font-title text-title-md flex items-center justify-center hover:bg-light-surface-variant">
                  +
                </button>
              </div>
            </div>
          </section>
          {/* Prayer Times Card */}
          <section aria-label={'معاينة المواقيت'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg divide-y divide-light-outline-variant overflow-hidden">
            <div className="p-gutter-md flex items-center justify-between">
              <span className="font-title text-title-md text-light-on-surface">
                صلاة الفجر
              </span>
              <span className="font-mono text-title-md text-light-primary tabular-nums">
                ٠٥:١٢
              </span>
            </div>
            <div className="p-gutter-md flex items-center justify-between">
              <span className="font-title text-title-md text-light-on-surface">
                صلاة الظهر
              </span>
              <span className="font-mono text-title-md text-light-primary tabular-nums">
                ١٢:٠٤
              </span>
            </div>
            <div id={'row-asr'} className="p-gutter-md flex items-center justify-between">
              <span className="font-title text-title-md text-light-on-surface">
                صلاة العصر
              </span>
              <span className="font-mono text-title-md text-light-primary tabular-nums">
                ١٥:٠٠
              </span>
            </div>
            <div className="p-gutter-md flex items-center justify-between">
              <span className="font-title text-title-md text-light-on-surface">
                صلاة المغرب
              </span>
              <span className="font-mono text-title-md text-light-primary tabular-nums">
                ١٧:٢٢
              </span>
            </div>
            <div id={'row-isha'} className="p-gutter-md flex items-center justify-between">
              <span className="font-title text-title-md text-light-on-surface">
                صلاة العشاء
              </span>
              <span className="font-mono text-title-md text-light-primary tabular-nums">
                ١٨:٣٢
              </span>
            </div>
          </section>
        </main>
      </div>
    </div>
    </>
  );
}
