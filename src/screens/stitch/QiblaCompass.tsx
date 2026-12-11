// @ts-nocheck
// منقول حرفيًا من الستيتش: _33\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { prayerPrefs } from '../../lib/store';
import { qiblaDeg, dirName } from '../../lib/prayer';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var compassBtn = document.getElementById('qibla-mode-compass');
      var sunBtn = document.getElementById('qibla-mode-sun');
      var label = document.getElementById('qibla-degree-label');

      compassBtn.addEventListener('click', function () {
        compassBtn.className = 'px-gutter-sm py-0.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm';
        sunBtn.className = 'px-gutter-sm py-0.5 rounded-full text-light-on-surface-variant font-label text-label-sm';
        label.textContent = qLabel();
      });

      sunBtn.addEventListener('click', function () {
        sunBtn.className = 'px-gutter-sm py-0.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm';
        compassBtn.className = 'px-gutter-sm py-0.5 rounded-full text-light-on-surface-variant font-label text-label-sm';
        label.textContent = 'وضع الشمس: وجّه المؤشر نحو قرص الشمس';
      });

      var heading = 0;
      function toAr(n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
      function qLabel() { var q = qiblaDeg(); return 'اتجاه القبلة: ' + toAr(Math.round(q)) + '° ' + dirName(q); }
      function draw() { var p = prayerPrefs.get(), q = qiblaDeg(), n = document.getElementById('rw-qibla-needle');
        if (n) n.style.transform = 'rotate(' + (q - heading) + 'deg)';
        var c = document.getElementById('rw-qibla-coords'); if (c) c.textContent = Math.abs(p.lat).toFixed(2) + '° ' + (p.lat >= 0 ? 'N' : 'S') + ', ' + Math.abs(p.lng).toFixed(2) + '° ' + (p.lng >= 0 ? 'E' : 'W');
        var ct = document.getElementById('rw-qibla-city'); if (ct) ct.textContent = p.city;
        if (compassBtn.className.indexOf('bg-light-primary') !== -1) label.textContent = qLabel(); }
      draw();
      if (window.__rwQibla33) { removeEventListener('deviceorientationabsolute', window.__rwQibla33); removeEventListener('deviceorientation', window.__rwQibla33); }
      window.__rwQibla33 = function (e) { if (!document.getElementById('rw-qibla-needle')) return; var h = e.webkitCompassHeading != null ? e.webkitCompassHeading : (e.absolute && e.alpha != null ? 360 - e.alpha : null); if (h == null) return; heading = h; draw(); };
      addEventListener('deviceorientationabsolute', window.__rwQibla33);
      addEventListener('deviceorientation', window.__rwQibla33);
      document.getElementById('refresh-location-btn').addEventListener('click', function () {
        var b = this; if (!navigator.geolocation) return;
        navigator.geolocation.getCurrentPosition(function (pos) { prayerPrefs.set({ lat: pos.coords.latitude, lng: pos.coords.longitude, city: 'موقعك الحالي' }); draw(); b.textContent = 'تم التحديث ✓'; }, function () {}, { enableHighAccuracy: true, timeout: 15000 });
      });
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function QiblaCompass() {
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
            القبلة والموقع
          </h1>
          <div className="w-10 h-10 shrink-0" aria-hidden={'true'}>
          </div>
        </header>
        <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
          {/* Compass Card */}
          <section aria-label={'بوصلة القبلة'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-t-4 border-t-light-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    explore
                  </span>
                </span>
                <h2 className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  اتجاه القبلة الشريفة
                </h2>
              </div>
              <div className="inline-flex rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 p-0.5">
                <button type={'button'} id={'qibla-mode-compass'} className="px-gutter-sm py-0.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">
                  البوصلة
                </button>
                <button type={'button'} id={'qibla-mode-sun'} className="px-gutter-sm py-0.5 rounded-full text-light-on-surface-variant font-label text-label-sm">
                  وضع الشمس
                </button>
              </div>
            </header>
            <div className="flex flex-col items-center gap-gutter-md py-gutter-md">
              <div className="relative w-44 h-44 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm border-2 border-light-outline-variant/60 flex items-center justify-center">
                <span className="absolute top-2 font-mono text-label-sm text-light-on-surface-variant">
                  ش
                </span>
                <span className="absolute bottom-2 font-mono text-label-sm text-light-on-surface-variant">
                  ج
                </span>
                <span className="absolute right-2.5 font-mono text-label-sm text-light-on-surface-variant">
                  ق
                </span>
                <span className="absolute left-2.5 font-mono text-label-sm text-light-on-surface-variant">
                  غ
                </span>
                <div className="w-28 h-28 rounded-full border border-dashed border-accent flex items-center justify-center" id="rw-qibla-needle" style={{ transform: 'rotate(198deg)' }}>
                  <div className="flex flex-col items-center -mt-6">
                    <span className="material-symbols-outlined text-headline-lg text-light-primary" aria-hidden={'true'}>
                      navigation
                    </span>
                  </div>
                </div>
                <span className="absolute w-3.5 h-3.5 rounded-full bg-light-secondary border-2 border-light-surface-container-lowest" aria-hidden={'true'}>
                </span>
              </div>
              <span id={'qibla-degree-label'} className="font-title text-title-md text-light-primary tabular-nums">
                اتجاه القبلة: ١٩٨° جنوب غرب
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant text-center">
                ضع الهاتف على سطح مستوٍ بعيداً عن المعادن للحصول على أدق قراءة، أو استخدم وضع الشمس للأجهزة بلا بوصلة.
              </p>
            </div>
          </section>
          {/* Location Card */}
          <section aria-label={'الموقع الجغرافي'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm min-w-0">
                <span className="w-10 h-10 rounded-full bg-light-surface-container-low/75 backdrop-blur-sm text-light-secondary border border-light-outline-variant/60 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    location_on
                  </span>
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-light-on-surface truncate">
                    <span id="rw-qibla-city">{prayerPrefs.get().city}</span>
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    <span id="rw-qibla-coords" dir="ltr"></span>
                  </span>
                </div>
              </div>
              <button id={'refresh-location-btn'} type={'button'} className="px-gutter-md py-gutter-xs rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-primary font-label text-label-sm hover:bg-light-surface-variant shrink-0">
                تحديث الموقع
              </button>
            </div>
          </section>
        </main>
      </div>
    </div>
    </>
  );
}
