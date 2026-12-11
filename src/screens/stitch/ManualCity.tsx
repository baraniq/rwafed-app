// @ts-nocheck
// منقول حرفيًا من الستيتش: _56\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { prayerPrefs } from '../../lib/store';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var searchInput = document.getElementById('city-search-input');
      var regionButtons = document.querySelectorAll('#region-filters button');
      var cityOptions = document.querySelectorAll('.city-option');
      var emptyMsg = document.getElementById('empty-cities-msg');
      var countLabel = document.getElementById('cities-count-label');
      var currentRegion = 'all';

      function toArabicDigits(val) {
        return String(val).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; });
      }

      function filterCities() {
        var query = (searchInput ? searchInput.value : '').trim();
        var visibleCount = 0;

        cityOptions.forEach(function (btn) {
          var cityName = btn.getAttribute('data-city') || '';
          var region = btn.getAttribute('data-region') || '';
          var matchRegion = currentRegion === 'all' || region === currentRegion;
          var matchQuery = !query || cityName.indexOf(query) !== -1;

          if (matchRegion && matchQuery) {
            btn.classList.remove('hidden');
            visibleCount++;
          } else {
            btn.classList.add('hidden');
          }
        });

        if (emptyMsg) {
          if (visibleCount === 0) emptyMsg.classList.remove('hidden');
          else emptyMsg.classList.add('hidden');
        }
        if (countLabel) {
          countLabel.textContent = toArabicDigits(visibleCount) + ' مدينة';
        }
      }

      if (searchInput) {
        searchInput.addEventListener('input', filterCities);
      }

      regionButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          currentRegion = btn.getAttribute('data-region') || 'all';
          regionButtons.forEach(function (b) {
            var active = b === btn;
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
            b.className = active
              ? 'rounded-full px-gutter-md py-gutter-xs bg-light-primary text-light-on-primary font-label text-label-sm transition-colors duration-state-change'
              : 'rounded-full px-gutter-md py-gutter-xs bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:bg-light-surface-container transition-colors duration-state-change';
          });
          filterCities();
        });
      });

      cityOptions.forEach(function (btn) {
        btn.addEventListener('click', function () {
          cityOptions.forEach(function (b) {
            var selected = b === btn;
            b.setAttribute('aria-checked', selected ? 'true' : 'false');
            b.classList.toggle('bg-light-surface-container-low', selected);
            var title = b.querySelector('.city-title');
            var check = b.querySelector('.city-check');
            if (title) {
              title.classList.toggle('text-light-primary', selected);
              title.classList.toggle('text-light-on-surface', !selected);
            }
            if (check) check.classList.toggle('hidden', !selected);
          });

          var cityFull = btn.getAttribute('data-city');
          var cityShort = btn.getAttribute('data-short');
          var coords = btn.getAttribute('data-coords');
          var tz = btn.getAttribute('data-tz');

          var pill = document.getElementById('header-city-pill');
          var activeName = document.getElementById('active-city-name');
          var activeCoords = document.getElementById('active-city-coords');
          var activeTz = document.getElementById('active-city-tz');
          var manualTz = document.getElementById('manual-tz-label');
          var latInput = document.getElementById('lat-input');
          var lngInput = document.getElementById('lng-input');

          if (pill && cityShort) pill.textContent = cityShort;
          if (activeName && cityFull) activeName.textContent = cityFull;
          if (activeCoords && coords) activeCoords.textContent = coords;
          if (activeTz && tz) activeTz.textContent = tz;
          if (manualTz && tz) manualTz.textContent = tz;

          if (coords && latInput && lngInput) {
            var parts = coords.split(',');
            if (parts.length === 2) {
              latInput.value = parts[0].replace(/[^\d.]/g, '');
              lngInput.value = parts[1].replace(/[^\d.]/g, '');
            }
          }
        });
      });

      var gpsBtn = document.getElementById('gps-toggle-btn');
      var gpsDesc = document.getElementById('gps-mode-desc');
      if (gpsBtn) {
        gpsBtn.addEventListener('click', function () {
          var isOn = gpsBtn.getAttribute('aria-checked') === 'true';
          var next = !isOn;
          gpsBtn.setAttribute('aria-checked', next ? 'true' : 'false');
          var knob = gpsBtn.querySelector('span');
          if (next) {
            gpsBtn.classList.remove('bg-light-surface-container-highest', 'border', 'border-light-outline-variant', 'justify-end');
            gpsBtn.classList.add('bg-light-primary', 'justify-start');
            if (knob) {
              knob.classList.remove('bg-light-on-surface');
              knob.classList.add('bg-light-on-primary');
            }
            if (gpsDesc) gpsDesc.textContent = 'مفعّل — يتم تحديث المدينة تلقائياً عبر GPS';
          } else {
            gpsBtn.classList.remove('bg-light-primary', 'justify-start');
            gpsBtn.classList.add('bg-light-surface-container-highest', 'border', 'border-light-outline-variant', 'justify-end');
            if (knob) {
              knob.classList.remove('bg-light-on-primary');
              knob.classList.add('bg-light-on-surface');
            }
            if (gpsDesc) gpsDesc.textContent = 'معطّل — يتم الاعتماد على اختيارك اليدوي';
          }
        });
      }

      var cur = document.querySelector('.city-option[data-short="' + prayerPrefs.get().city + '"]'); if (cur) cur.click();
      var saveBtn = document.getElementById('save-city-btn');
      var saveLabel = document.getElementById('save-city-label');
      if (saveBtn && saveLabel) {
        saveBtn.addEventListener('click', function () {
          var sel = document.querySelector('.city-option[aria-checked="true"]');
          var co = sel ? (sel.getAttribute('data-coords') || '') : '';
          var la = parseFloat((document.getElementById('lat-input') || {}).value), ln = parseFloat((document.getElementById('lng-input') || {}).value);
          if (/S/.test(co)) la = -Math.abs(la); if (/W/.test(co)) ln = -Math.abs(ln);
          if (gpsBtn && gpsBtn.getAttribute('aria-checked') === 'true' && navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(function (pos) { prayerPrefs.set({ lat: pos.coords.latitude, lng: pos.coords.longitude, city: 'موقعك الحالي' }); });
          } else if (!isNaN(la) && !isNaN(ln)) {
            prayerPrefs.set({ lat: la, lng: ln, city: sel ? (sel.getAttribute('data-short') || prayerPrefs.get().city) : 'موقع مخصّص' });
          }
          saveLabel.textContent = 'تم حفظ المدينة وتحديث المواقيت';
          setTimeout(function () {
            saveLabel.textContent = 'حفظ المدينة المختارة';
          }, 2200);
        });
      }
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function ManualCity() {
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
              اختيار المدينة يدوياً
            </h1>
          </div>
        </div>
        <span id={'header-city-pill'} className="inline-flex items-center rounded-full px-gutter-md py-gutter-xs bg-light-surface-variant text-light-primary border border-light-outline-variant font-label text-label-sm shrink-0" data-design-text-token={'label-sm'}>
          النجف الأشرف
        </span>
      </header>
      <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-xl">
        {/* Active City & Location Mode Card */}
        <section aria-label={'المدينة المعتمدة حالياً'} className="rounded-lg bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-start justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs min-w-0 flex-1">
              <span className="font-label text-label-sm text-light-secondary" data-design-text-token={'label-sm'}>
                المدينة المعتمدة للمواقيت والقبلة
              </span>
              <p id={'active-city-name'} className="font-headline text-headline-lg text-light-primary" data-design-text-token={'headline-lg'}>
                النجف الأشرف، العراق
              </p>
              <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                <span id={'active-city-coords'} className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                  32.02° N, 44.34° E
                </span>
                <span className="text-light-outline-variant" aria-hidden={'true'}>
                  ·
                </span>
                <span id={'active-city-tz'} className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                  UTC+03:00
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-light-primary text-headline-md shrink-0" aria-hidden={'true'}>
              location_on
            </span>
          </div>
          <div className="rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 p-gutter-md flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col min-w-0 flex-1">
              <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                تحديد الموقع تلقائياً (GPS)
              </span>
              <span id={'gps-mode-desc'} className="font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
                معطّل — يتم الاعتماد على اختيارك اليدوي
              </span>
            </div>
            <button type={'button'} id={'gps-toggle-btn'} role={'switch'} aria-checked={'false'} aria-label={'تحديد الموقع تلقائياً'} className="w-12 h-7 rounded-full bg-light-surface-container-highest border border-light-outline-variant p-gutter-xs flex items-center justify-end shrink-0 transition-colors duration-state-change">
              <span className="w-5 h-5 rounded-full bg-light-on-surface">
              </span>
            </button>
          </div>
        </section>
        {/* Search & Region Filter */}
        <section aria-label={'البحث عن مدينة'} className="flex flex-col gap-gutter-md">
          <div className="relative">
            <span className="material-symbols-outlined text-light-on-surface-variant text-title-md absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden={'true'}>
              search
            </span>
            <input type={'search'} id={'city-search-input'} placeholder={'ابحث عن مدينة أو دولة...'} aria-label={'ابحث عن مدينة أو دولة'} className="w-full rounded-md bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 pr-12 pl-4 py-gutter-md font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
          </div>
          <div id={'region-filters'} className="flex flex-wrap items-center gap-gutter-xs" role={'group'} aria-label={'تصفية حسب المنطقة'}>
            <button type={'button'} data-region={'all'} aria-pressed={'true'} className="rounded-full px-gutter-md py-gutter-xs bg-light-primary text-light-on-primary font-label text-label-sm transition-colors duration-state-change">
              الكل
            </button>
            <button type={'button'} data-region={'iraq'} aria-pressed={'false'} className="rounded-full px-gutter-md py-gutter-xs bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm hover:bg-light-surface-container transition-colors duration-state-change">
              العراق
            </button>
            <button type={'button'} data-region={'iran'} aria-pressed={'false'} className="rounded-full px-gutter-md py-gutter-xs bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm hover:bg-light-surface-container transition-colors duration-state-change">
              إيران
            </button>
            <button type={'button'} data-region={'gulf'} aria-pressed={'false'} className="rounded-full px-gutter-md py-gutter-xs bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm hover:bg-light-surface-container transition-colors duration-state-change">
              الخليج
            </button>
            <button type={'button'} data-region={'world'} aria-pressed={'false'} className="rounded-full px-gutter-md py-gutter-xs bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 text-light-on-surface font-label text-label-sm hover:bg-light-surface-container transition-colors duration-state-change">
              الشام والمهجر
            </button>
          </div>
        </section>
        {/* Cities List */}
        <section aria-label={'المدن المتوفرة'} className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm px-gutter-xs">
            <h2 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
              المدن الشائعة
            </h2>
            <span id={'cities-count-label'} className="font-label text-label-sm text-light-on-surface-variant tabular-nums" data-design-text-token={'label-sm'}>
              ١١ مدينة
            </span>
          </div>
          <div id={'cities-list'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md divide-y divide-light-outline-variant" role={'radiogroup'} aria-label={'قائمة المدن'}>
            <button type={'button'} data-city={'النجف الأشرف، العراق'} data-short={'النجف الأشرف'} data-coords={'32.02° N, 44.34° E'} data-tz={'UTC+03:00'} data-region={'iraq'} aria-checked={'true'} className="city-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md bg-light-surface-container-low/75 backdrop-blur-sm hover:bg-light-surface-container transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="city-title font-title text-title-md text-light-primary" data-design-text-token={'title-md'}>
                  النجف الأشرف، العراق
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                  32.02° N, 44.34° E · UTC+03:00
                </span>
              </div>
              <span className="city-check material-symbols-outlined text-light-primary text-title-md shrink-0" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
            <button type={'button'} data-city={'كربلاء المقدسة، العراق'} data-short={'كربلاء المقدسة'} data-coords={'32.61° N, 44.02° E'} data-tz={'UTC+03:00'} data-region={'iraq'} aria-checked={'false'} className="city-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="city-title font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  كربلاء المقدسة، العراق
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                  32.61° N, 44.02° E · UTC+03:00
                </span>
              </div>
              <span className="city-check material-symbols-outlined text-light-primary text-title-md shrink-0 hidden" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
            <button type={'button'} data-city={'بغداد، العراق'} data-short={'بغداد'} data-coords={'33.31° N, 44.36° E'} data-tz={'UTC+03:00'} data-region={'iraq'} aria-checked={'false'} className="city-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="city-title font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  بغداد، العراق
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                  33.31° N, 44.36° E · UTC+03:00
                </span>
              </div>
              <span className="city-check material-symbols-outlined text-light-primary text-title-md shrink-0 hidden" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
            <button type={'button'} data-city={'البصرة، العراق'} data-short={'البصرة'} data-coords={'30.50° N, 47.78° E'} data-tz={'UTC+03:00'} data-region={'iraq'} aria-checked={'false'} className="city-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="city-title font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  البصرة، العراق
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                  30.50° N, 47.78° E · UTC+03:00
                </span>
              </div>
              <span className="city-check material-symbols-outlined text-light-primary text-title-md shrink-0 hidden" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
            <button type={'button'} data-city={'قم المقدسة، إيران'} data-short={'قم المقدسة'} data-coords={'34.64° N, 50.87° E'} data-tz={'UTC+03:30'} data-region={'iran'} aria-checked={'false'} className="city-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="city-title font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  قم المقدسة، إيران
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                  34.64° N, 50.87° E · UTC+03:30
                </span>
              </div>
              <span className="city-check material-symbols-outlined text-light-primary text-title-md shrink-0 hidden" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
            <button type={'button'} data-city={'مشهد المقدسة، إيران'} data-short={'مشهد المقدسة'} data-coords={'36.26° N, 59.61° E'} data-tz={'UTC+03:30'} data-region={'iran'} aria-checked={'false'} className="city-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="city-title font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  مشهد المقدسة، إيران
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                  36.26° N, 59.61° E · UTC+03:30
                </span>
              </div>
              <span className="city-check material-symbols-outlined text-light-primary text-title-md shrink-0 hidden" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
            <button type={'button'} data-city={'المنامة، البحرين'} data-short={'المنامة'} data-coords={'26.22° N, 50.58° E'} data-tz={'UTC+03:00'} data-region={'gulf'} aria-checked={'false'} className="city-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="city-title font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  المنامة، البحرين
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                  26.22° N, 50.58° E · UTC+03:00
                </span>
              </div>
              <span className="city-check material-symbols-outlined text-light-primary text-title-md shrink-0 hidden" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
            <button type={'button'} data-city={'مدينة الكويت، الكويت'} data-short={'الكويت'} data-coords={'29.37° N, 47.97° E'} data-tz={'UTC+03:00'} data-region={'gulf'} aria-checked={'false'} className="city-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="city-title font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  مدينة الكويت، الكويت
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                  29.37° N, 47.97° E · UTC+03:00
                </span>
              </div>
              <span className="city-check material-symbols-outlined text-light-primary text-title-md shrink-0 hidden" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
            <button type={'button'} data-city={'بيروت، لبنان'} data-short={'بيروت'} data-coords={'33.89° N, 35.50° E'} data-tz={'UTC+02:00'} data-region={'world'} aria-checked={'false'} className="city-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="city-title font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  بيروت، لبنان
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                  33.89° N, 35.50° E · UTC+02:00
                </span>
              </div>
              <span className="city-check material-symbols-outlined text-light-primary text-title-md shrink-0 hidden" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
            <button type={'button'} data-city={'لندن، المملكة المتحدة'} data-short={'لندن'} data-coords={'51.50° N, 0.12° W'} data-tz={'UTC+00:00'} data-region={'world'} aria-checked={'false'} className="city-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="city-title font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  لندن، المملكة المتحدة
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                  51.50° N, 0.12° W · UTC+00:00
                </span>
              </div>
              <span className="city-check material-symbols-outlined text-light-primary text-title-md shrink-0 hidden" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
            <button type={'button'} data-city={'ديترويت، الولايات المتحدة'} data-short={'ديترويت'} data-coords={'42.33° N, 83.04° W'} data-tz={'UTC-05:00'} data-region={'world'} aria-checked={'false'} className="city-option w-full text-right p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
              <div className="flex flex-col min-w-0 flex-1">
                <span className="city-title font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                  ديترويت، الولايات المتحدة
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                  42.33° N, 83.04° W · UTC-05:00
                </span>
              </div>
              <span className="city-check material-symbols-outlined text-light-primary text-title-md shrink-0 hidden" aria-hidden={'true'}>
                check_circle
              </span>
            </button>
          </div>
          <p id={'empty-cities-msg'} className="hidden rounded-md bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 p-gutter-lg text-center font-body text-body-md text-light-on-surface-variant" data-design-text-token={'body-md'}>
            لم يُعثر على مدينة مطابقة لبحثك. يمكنك إدخال الإحداثيات يدوياً أدناه.
          </p>
        </section>
        {/* Manual Coordinates Card */}
        <section aria-label={'إدخال الإحداثيات يدوياً'} className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface px-gutter-xs" data-design-text-token={'headline-md'}>
            إحداثيات مخصّصة
          </h2>
          <div className="rounded-md bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 p-gutter-md flex flex-col gap-gutter-md">
            <div className="grid grid-cols-2 gap-gutter-sm">
              <label className="flex flex-col gap-gutter-xs min-w-0">
                <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token={'label-sm'}>
                  خط العرض (Latitude)
                </span>
                <input type={'text'} id={'lat-input'} defaultValue={'32.02'} dir={'ltr'} className="w-full rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm font-mono text-mono-sm text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
              </label>
              <label className="flex flex-col gap-gutter-xs min-w-0">
                <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token={'label-sm'}>
                  خط الطول (Longitude)
                </span>
                <input type={'text'} id={'lng-input'} defaultValue={'44.34'} dir={'ltr'} className="w-full rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 px-gutter-md py-gutter-sm font-mono text-mono-sm text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
              </label>
            </div>
            <div className="flex items-center justify-between gap-gutter-md pt-gutter-xs border-t border-light-outline-variant">
              <span className="font-label text-label-sm text-light-on-surface-variant" data-design-text-token={'label-sm'}>
                المنطقة الزمنية
              </span>
              <span id={'manual-tz-label'} className="font-mono text-mono-sm text-light-on-surface tabular-nums" dir={'ltr'} data-design-text-token={'mono-sm'}>
                UTC+03:00
              </span>
            </div>
          </div>
        </section>
        {/* Save Button */}
        <div className="pt-gutter-xs">
          <button type={'button'} id={'save-city-btn'} className="w-full inline-flex items-center justify-center gap-gutter-xs rounded px-gutter-lg py-gutter-md bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              check_circle
            </span>
            <span id={'save-city-label'} className="font-label text-label-lg" data-design-text-token={'label-lg'}>
              حفظ المدينة المختارة
            </span>
          </button>
        </div>
      </main>
    </div>
    </>
  );
}
