// @ts-nocheck
// منقول حرفيًا من الستيتش: _58\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { prayerPrefs } from '../../lib/store';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var KAABA_LAT = 21.422487;
      var KAABA_LNG = 39.826206;
      var currentLat = 32.0280;
      var currentLng = 44.3300;
      var heading = 180;
      var qiblaBearing = 202.9;

      // Populate SVG degree ticks
      var ticksGroup = document.getElementById('compass-ticks');
      if (ticksGroup) {
        for (var deg = 0; deg < 360; deg += 5) {
          var isMajor = deg % 30 === 0;
          var isMed = deg % 10 === 0;
          var rOuter = 122;
          var rInner = isMajor ? 110 : (isMed ? 114 : 118);
          var rad = (deg - 90) * Math.PI / 180;
          var x1 = 130 + rInner * Math.cos(rad);
          var y1 = 130 + rInner * Math.sin(rad);
          var x2 = 130 + rOuter * Math.cos(rad);
          var y2 = 130 + rOuter * Math.sin(rad);
          var line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
          line.setAttribute('x1', x1.toFixed(1));
          line.setAttribute('y1', y1.toFixed(1));
          line.setAttribute('x2', x2.toFixed(1));
          line.setAttribute('y2', y2.toFixed(1));
          line.setAttribute('stroke', isMajor ? '#3F4945' : '#BFC9C4');
          line.setAttribute('stroke-width', isMajor ? '1.8' : '1');
          ticksGroup.appendChild(line);
        }
      }

      function toRad(d) { return d * Math.PI / 180; }
      function toDeg(r) { return r * 180 / Math.PI; }

      function toArabicDigits(val) {
        return String(val).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; });
      }

      function calcQiblaBearing(lat, lng) {
        var phi1 = toRad(lat);
        var phiK = toRad(KAABA_LAT);
        var dLambda = toRad(KAABA_LNG - lng);
        var y = Math.sin(dLambda);
        var x = Math.cos(phi1) * Math.tan(phiK) - Math.sin(phi1) * Math.cos(dLambda);
        var brng = toDeg(Math.atan2(y, x));
        return (brng + 360) % 360;
      }

      function calcDistanceKm(lat, lng) {
        var R = 6371;
        var dLat = toRad(KAABA_LAT - lat);
        var dLon = toRad(KAABA_LNG - lng);
        var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
          Math.cos(toRad(lat)) * Math.cos(toRad(KAABA_LAT)) *
          Math.sin(dLon / 2) * Math.sin(dLon / 2);
        return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
      }

      function getCardinalArabic(deg) {
        var dirs = ['شمال', 'شمال شرق', 'شرق', 'جنوب شرق', 'جنوب', 'جنوب غرب', 'غرب', 'شمال غرب'];
        return dirs[Math.round(deg / 45) % 8];
      }

      function formatCoords(lat, lng) {
        var latStr = Math.abs(lat).toFixed(4) + '° ' + (lat >= 0 ? 'N' : 'S');
        var lngStr = Math.abs(lng).toFixed(4) + '° ' + (lng >= 0 ? 'E' : 'W');
        return latStr + ', ' + lngStr;
      }

      function updateCompass() {
        qiblaBearing = calcQiblaBearing(currentLat, currentLng);
        var distKm = calcDistanceKm(currentLat, currentLng);
        var bearingFixed = qiblaBearing.toFixed(1);

        var svg = document.getElementById('compass-svg');
        var pointer = document.getElementById('qibla-pointer-group');
        var pill = document.getElementById('qibla-bearing-pill');
        var degOut = document.getElementById('qibla-deg-readout');
        var cardOut = document.getElementById('qibla-cardinal-readout');
        var distOut = document.getElementById('qibla-dist-readout');
        var headOut = document.getElementById('heading-readout');

        if (pointer) pointer.setAttribute('transform', 'rotate(' + bearingFixed + ' 130 130)');
        if (svg) svg.style.transform = 'rotate(' + (-heading) + 'deg)';
        document.querySelectorAll('.cardinal-label').forEach(function (g) {
          var cx = g.getAttribute('data-x');
          var cy = g.getAttribute('data-y');
          g.setAttribute('transform', 'translate(' + cx + ',' + cy + ') rotate(' + heading + ')');
        });
        if (pill) pill.textContent = bearingFixed + '°';
        if (degOut) degOut.textContent = bearingFixed + '°';
        if (cardOut) cardOut.textContent = getCardinalArabic(qiblaBearing);
        if (distOut) distOut.textContent = toArabicDigits(distKm.toLocaleString('en-US')).replace(/,/g, '٬') + ' كم';
        if (headOut) headOut.textContent = Math.round(heading) + '°';

        // Alignment delta
        var diff = ((qiblaBearing - heading + 540) % 360) - 180;
        var absDiff = Math.abs(diff);
        var banner = document.getElementById('alignment-banner');
        var alignIcon = document.getElementById('alignment-icon');
        var alignText = document.getElementById('alignment-text');

        if (banner && alignIcon && alignText) {
          if (absDiff <= 2) {
            banner.className = 'w-full rounded bg-light-surface-variant border border-light-primary px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm transition-colors duration-state-change';
            alignIcon.textContent = 'verified';
            alignIcon.className = 'material-symbols-outlined text-light-primary text-title-md shrink-0';
            alignText.textContent = 'أنت متجه نحو القبلة بدقة';
            alignText.className = 'font-label text-label-sm text-light-primary';
          } else {
            banner.className = 'w-full rounded bg-light-surface-container-low border border-light-outline-variant px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm transition-colors duration-state-change';
            alignIcon.textContent = 'explore';
            alignIcon.className = 'material-symbols-outlined text-light-secondary text-title-md shrink-0';
            var dirWord = diff > 0 ? 'لليمين' : 'لليسار';
            alignText.textContent = 'أدر الجهاز ' + toArabicDigits(Math.round(absDiff)) + '° ' + dirWord + ' لمحاذاة القبلة';
            alignText.className = 'font-label text-label-sm text-light-on-surface';
          }
        }
      }

      var slider = document.getElementById('heading-slider');
      if (slider) {
        slider.addEventListener('input', function () {
          heading = Number(slider.value);
          updateCompass();
        });
      }

      var snapBtn = document.getElementById('snap-to-qibla-btn');
      if (snapBtn && slider) {
        snapBtn.addEventListener('click', function () {
          heading = Math.round(qiblaBearing);
          slider.value = heading;
          updateCompass();
        });
      }

      document.querySelectorAll('.city-pill').forEach(function (pill) {
        pill.addEventListener('click', function () {
          document.querySelectorAll('.city-pill').forEach(function (p) {
            var active = p === pill;
            p.setAttribute('aria-pressed', active ? 'true' : 'false');
            p.className = active
              ? 'city-pill rounded-full px-gutter-md py-gutter-xs bg-light-primary text-light-on-primary font-label text-label-sm transition-colors duration-state-change'
              : 'city-pill rounded-full px-gutter-md py-gutter-xs bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:bg-light-surface-container transition-colors duration-state-change';
          });

          currentLat = parseFloat(pill.getAttribute('data-lat'));
          currentLng = parseFloat(pill.getAttribute('data-lng'));
          var name = pill.getAttribute('data-name');
          var decl = pill.getAttribute('data-decl');

          var nameEl = document.getElementById('loc-city-name');
          var coordsEl = document.getElementById('loc-coords-text');
          var declEl = document.getElementById('declination-label');

          if (nameEl && name) nameEl.textContent = name;
          if (coordsEl) coordsEl.textContent = formatCoords(currentLat, currentLng);
          if (declEl && decl) declEl.textContent = decl;

          updateCompass();
        });
      });

      document.querySelectorAll('.toggle-switch').forEach(function (btn) {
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
        });
      });

      var calibBtn = document.getElementById('calibrate-btn');
      var calibStatus = document.getElementById('calib-status');
      if (calibBtn && calibStatus) {
        calibBtn.addEventListener('click', function () {
          calibBtn.textContent = 'تمت المعايرة';
          calibStatus.textContent = 'المستشعر معاير بدقة عالية الآن';
          setTimeout(function () {
            calibBtn.textContent = 'معايرة الآن';
          }, 2200);
        });
      }

      updateCompass();
      // موقع الجهاز
      if (navigator.geolocation) navigator.geolocation.getCurrentPosition(function (pos) {
        currentLat = pos.coords.latitude; currentLng = pos.coords.longitude;
        var nameEl = document.getElementById('loc-city-name'), coordsEl = document.getElementById('loc-coords-text');
        if (nameEl) nameEl.textContent = 'موقعك الحالي';
        prayerPrefs.set({ lat: currentLat, lng: currentLng, city: 'موقعك الحالي' });
        if (coordsEl) coordsEl.textContent = formatCoords(currentLat, currentLng);
        updateCompass();
      }, function () {}, { enableHighAccuracy: true, timeout: 15000 });
      // اتجاه الجهاز من البوصلة
      if (window.__rwQibla) { removeEventListener('deviceorientationabsolute', window.__rwQibla); removeEventListener('deviceorientation', window.__rwQibla); }
      window.__rwQibla = function (e) {
        if (!document.getElementById('compass-svg')) return;
        var h = e.webkitCompassHeading != null ? e.webkitCompassHeading : (e.absolute && e.alpha != null ? 360 - e.alpha : null);
        if (h == null) return;
        heading = h; if (slider) slider.value = Math.round(h); updateCompass();
      };
      addEventListener('deviceorientationabsolute', window.__rwQibla);
      addEventListener('deviceorientation', window.__rwQibla);
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function QiblaLocation() {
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
              الإعدادات · المواقيت والقبلة
            </span>
            <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
              القبلة وتحديد الموقع
            </h1>
          </div>
        </div>
        <span id={'qibla-bearing-pill'} className="inline-flex items-center rounded-full px-gutter-md py-gutter-xs bg-light-surface-variant text-light-primary border border-light-outline-variant font-mono text-mono-sm tabular-nums shrink-0" dir={'ltr'} data-design-text-token={'mono-sm'}>
          202.9°
        </span>
      </header>
      <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-xl">
        {/* Precision Qibla Compass Card */}
        <section aria-label={'بوصلة القبلة الدقيقة'} className="rounded-lg bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 p-gutter-lg flex flex-col items-center gap-gutter-md">
          {/* Alignment Status Banner */}
          <div id={'alignment-banner'} className="w-full rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm transition-colors duration-state-change">
            <div className="flex items-center gap-gutter-xs min-w-0">
              <span id={'alignment-icon'} className="material-symbols-outlined text-light-secondary text-title-md shrink-0" aria-hidden={'true'}>
                explore
              </span>
              <span id={'alignment-text'} className="font-label text-label-sm text-light-on-surface" data-design-text-token={'label-sm'}>
                أدر الجهاز ٢٣° لليسار لمحاذاة القبلة
              </span>
            </div>
            <span id={'accuracy-badge'} className="font-label text-label-sm text-light-primary shrink-0" data-design-text-token={'label-sm'}>
              دقة عالية
            </span>
          </div>
          {/* Fixed Phone Heading Marker */}
          <div className="flex flex-col items-center -mb-gutter-sm">
            <span className="font-label text-label-sm text-light-secondary" data-design-text-token={'label-sm'}>
              اتجاه الهاتف
            </span>
            <span className="material-symbols-outlined text-light-primary text-title-md" aria-hidden={'true'}>
              arrow_drop_down
            </span>
          </div>
          {/* SVG High-Precision Compass */}
          <div className="relative w-64 h-64 flex items-center justify-center">
            <svg id={'compass-svg'} viewBox={'0 0 260 260'} className="w-full h-full transition-transform duration-150 ease-out" role={'img'} aria-label={'قرص بوصلة القبلة'}>
              {/* Outer Ring */}
              <circle cx={'130'} cy={'130'} r={'122'} fill={'none'} stroke={'currentColor'} strokeWidth={'1.5'} className="text-light-outline-variant">
              </circle>
              <circle cx={'130'} cy={'130'} r={'106'} fill={'none'} stroke={'currentColor'} strokeWidth={'1'} className="text-light-outline-variant/60">
              </circle>
              {/* Degree Ticks Group (populated cleanly by JS) */}
              <g id={'compass-ticks'}>
              </g>
              {/* Cardinal Directions */}
              <text x={'130'} y={'34'} textAnchor={'middle'} className="fill-light-error font-label text-label-sm font-bold">
                ش
              </text>
              <text x={'226'} y={'135'} textAnchor={'middle'} className="fill-light-on-surface-variant font-label text-label-sm">
                شر
              </text>
              <text x={'130'} y={'234'} textAnchor={'middle'} className="fill-light-on-surface-variant font-label text-label-sm">
                ج
              </text>
              <text x={'34'} y={'135'} textAnchor={'middle'} className="fill-light-on-surface-variant font-label text-label-sm">
                غ
              </text>
              {/* Qibla Pointer Group (rotated to exact Qibla bearing inside dial) */}
              <g id={'qibla-pointer-group'} transform={'rotate(202.9 130 130)'}>
                {/* Dashed Sightline */}
                <line x1={'130'} y1={'130'} x2={'130'} y2={'38'} stroke={'#574330'} strokeWidth={'2'} strokeDasharray={'4 3'}>
                </line>
                {/* Arrow Tip */}
                <polygon points={'130,22 122,40 138,40'} fill={'#574330'}>
                </polygon>
                {/* Kaaba Icon Marker */}
                <rect x={'122'} y={'44'} width={'16'} height={'16'} rx={'2'} fill={'#1C1C19'} stroke={'#B8860B'} strokeWidth={'1.5'}>
                </rect>
                <line x1={'122'} y1={'49'} x2={'138'} y2={'49'} stroke={'#B8860B'} strokeWidth={'1.5'}>
                </line>
              </g>
              {/* Center Pivot */}
              <circle cx={'130'} cy={'130'} r={'7'} fill={'#574330'}>
              </circle>
              <circle cx={'130'} cy={'130'} r={'3'} fill={'#FCF9F4'}>
              </circle>
            </svg>
          </div>
          {/* Exact Bearing & Distance Readout */}
          <div className="w-full grid grid-cols-3 gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant text-center">
            <div className="flex flex-col gap-gutter-xs min-w-0">
              <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token={'label-sm'}>
                زاوية القبلة
              </span>
              <span id={'qibla-deg-readout'} className="font-mono text-mono-sm text-light-primary tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                202.9°
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs min-w-0">
              <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token={'label-sm'}>
                الاتجاه
              </span>
              <span id={'qibla-cardinal-readout'} className="font-label text-label-sm text-light-on-surface" data-design-text-token={'label-sm'}>
                جنوب غرب
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs min-w-0">
              <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token={'label-sm'}>
                المسافة للكعبة
              </span>
              <span id={'qibla-dist-readout'} className="font-label text-label-sm text-light-on-surface tabular-nums" data-design-text-token={'label-sm'}>
                ١٬٢٥٤ كم
              </span>
            </div>
          </div>
        </section>
        {/* Live Heading Simulator (Test Compass Rotation) */}
        <section aria-label={'محاكاة اتجاه الجهاز'} className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm px-gutter-xs">
            <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
              محاكاة اتجاه البوصلة
            </h2>
            <span id={'heading-readout'} className="font-mono text-mono-sm text-light-secondary tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
              180°
            </span>
          </div>
          <div className="rounded-md bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 p-gutter-md flex flex-col gap-gutter-md">
            <input type={'range'} id={'heading-slider'} min={'0'} max={'359'} defaultValue={'180'} aria-label={'تدوير اتجاه الجهاز بالدرجات'} className="w-full accent-light-primary cursor-pointer" />
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                حرّك المؤشر لاختبار استجابة البوصلة
              </span>
              <button type={'button'} id={'snap-to-qibla-btn'} className="rounded px-gutter-md py-gutter-xs bg-light-surface-variant text-light-primary border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container transition-colors duration-state-change shrink-0">
                محاذاة القبلة
              </button>
            </div>
          </div>
        </section>
        {/* Active Location & Quick City Switch */}
        <section aria-label={'الموقع المعتمد لحساب القبلة'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            الموقع والإحداثيات
          </h2>
          <div className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md divide-y divide-light-outline-variant">
            <div className="p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-md">
                <div className="flex flex-col min-w-0 flex-1">
                  <span id={'loc-city-name'} className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                    النجف الأشرف، العراق
                  </span>
                  <span id={'loc-coords-text'} className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                    32.0280° N, 44.3300° E
                  </span>
                </div>
                <a href={'#/s/ManualCity'} className="rounded px-gutter-md py-gutter-xs bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 font-label text-label-sm text-light-primary hover:bg-light-surface-container transition-colors duration-state-change shrink-0">
                  تغيير المدينة
                </a>
              </div>
              <div id={'city-quick-pills'} className="flex flex-wrap gap-gutter-xs pt-gutter-xs" role={'group'} aria-label={'اختبار مدن سريعة'}>
                <button type={'button'} data-name={'النجف الأشرف، العراق'} data-lat={'32.0280'} data-lng={'44.3300'} data-decl={'+4.6° E'} aria-pressed={'true'} className="city-pill rounded-full px-gutter-md py-gutter-xs bg-light-primary text-light-on-primary font-label text-label-sm transition-colors duration-state-change">
                  النجف الأشرف
                </button>
                <button type={'button'} data-name={'كربلاء المقدسة، العراق'} data-lat={'32.6160'} data-lng={'44.0249'} data-decl={'+4.5° E'} aria-pressed={'false'} className="city-pill rounded-full px-gutter-md py-gutter-xs bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm hover:bg-light-surface-container transition-colors duration-state-change">
                  كربلاء
                </button>
                <button type={'button'} data-name={'بغداد، العراق'} data-lat={'33.3152'} data-lng={'44.3661'} data-decl={'+4.7° E'} aria-pressed={'false'} className="city-pill rounded-full px-gutter-md py-gutter-xs bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm hover:bg-light-surface-container transition-colors duration-state-change">
                  بغداد
                </button>
                <button type={'button'} data-name={'قم المقدسة، إيران'} data-lat={'34.6416'} data-lng={'50.8746'} data-decl={'+5.1° E'} aria-pressed={'false'} className="city-pill rounded-full px-gutter-md py-gutter-xs bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm hover:bg-light-surface-container transition-colors duration-state-change">
                  قم
                </button>
                <button type={'button'} data-name={'بيروت، لبنان'} data-lat={'33.8938'} data-lng={'35.5018'} data-decl={'+5.0° E'} aria-pressed={'false'} className="city-pill rounded-full px-gutter-md py-gutter-xs bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm hover:bg-light-surface-container transition-colors duration-state-change">
                  بيروت
                </button>
                <button type={'button'} data-name={'لندن، المملكة المتحدة'} data-lat={'51.5074'} data-lng={'-0.1278'} data-decl={'+1.1° E'} aria-pressed={'false'} className="city-pill rounded-full px-gutter-md py-gutter-xs bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm hover:bg-light-surface-container transition-colors duration-state-change">
                  لندن
                </button>
              </div>
            </div>
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  تصحيح الشمال الحقيقي
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  معادلة الانحراف المغناطيسي تلقائياً
                </span>
              </div>
              <span id={'declination-label'} className="font-mono text-mono-sm text-light-secondary tabular-nums shrink-0" dir={'ltr'} data-design-text-token={'mono-sm'}>
                +4.6° E
              </span>
            </div>
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  تحديد الموقع تلقائياً (GPS)
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  تحديث الإحداثيات عند السفر
                </span>
              </div>
              <button type={'button'} role={'switch'} aria-checked={'true'} aria-label={'تحديد الموقع تلقائياً'} className="toggle-switch w-12 h-7 rounded-full bg-light-primary p-gutter-xs flex items-center justify-start shrink-0 transition-colors duration-state-change">
                <span className="w-5 h-5 rounded-full bg-light-on-primary">
                </span>
              </button>
            </div>
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  الاهتزاز عند محاذاة القبلة
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                  نبضة خفيفة عند التطابق (±٢°)
                </span>
              </div>
              <button type={'button'} role={'switch'} aria-checked={'true'} aria-label={'الاهتزاز عند محاذاة القبلة'} className="toggle-switch w-12 h-7 rounded-full bg-light-primary p-gutter-xs flex items-center justify-start shrink-0 transition-colors duration-state-change">
                <span className="w-5 h-5 rounded-full bg-light-on-primary">
                </span>
              </button>
            </div>
          </div>
        </section>
        {/* Sensor Calibration */}
        <section aria-label={'معايرة المستشعر'} className="rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 p-gutter-md flex items-center justify-between gap-gutter-md">
          <div className="flex items-start gap-gutter-sm min-w-0 flex-1">
            <span className="material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden={'true'}>
              360
            </span>
            <div className="flex flex-col min-w-0">
              <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                معايرة البوصلة
              </span>
              <span id={'calib-status'} className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                حرّك الهاتف بشكل رقم ٨ عند ضعف الإشارة
              </span>
            </div>
          </div>
          <button type={'button'} id={'calibrate-btn'} className="rounded px-gutter-md py-gutter-xs bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 font-label text-label-sm text-light-primary hover:bg-light-surface-container transition-colors duration-state-change shrink-0">
            معايرة الآن
          </button>
        </section>
      </main>
    </div>
    </>
  );
}
