// @ts-nocheck
// منقول حرفيًا من الستيتش: _28\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';
import { runHijriCal } from '../../stitch/hijriCal';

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

      // Collapsible accordions
      function bindAccordion(btnId, panelId, chevronId) {
        var btn = document.getElementById(btnId);
        var panel = document.getElementById(panelId);
        var chevron = document.getElementById(chevronId);

        btn.addEventListener('click', function () {
          var isHidden = panel.classList.contains('hidden');
          if (isHidden) {
            panel.classList.remove('hidden');
            btn.setAttribute('aria-expanded', 'true');
            chevron.style.transform = 'rotate(0deg)';
          } else {
            panel.classList.add('hidden');
            btn.setAttribute('aria-expanded', 'false');
            chevron.style.transform = 'rotate(90deg)';
          }
        });
      }

      bindAccordion('upcoming-toggle', 'upcoming-panel', 'upcoming-chevron');
      bindAccordion('ahilla-toggle', 'ahilla-panel', 'ahilla-chevron');

      // Custom Occasions
      var CUSTOM_KEY = 'tarateel_custom_hijri_occasions';
      var btnAdd = document.getElementById('btn-add-occasion');
      var addForm = document.getElementById('add-occasion-form');
      var occInput = document.getElementById('occasion-title-input');
      var customList = document.getElementById('custom-occasions-list');

      function readCustom() {
        try {
          var raw = localStorage.getItem(CUSTOM_KEY);
          return raw ? JSON.parse(raw) : [];
        } catch (e) { return []; }
      }

      function renderCustom() {
        var items = readCustom();
        if (!items.length) {
          customList.classList.add('hidden');
          return;
        }
        customList.classList.remove('hidden');
        customList.innerHTML = items.map(function (title) {
          return (
            '<div class="p-gutter-md flex items-center justify-between gap-gutter-sm">' +
              '<div class="flex items-center gap-gutter-sm min-w-0">' +
                '<span class="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-light-surface-container-low text-light-secondary border border-light-secondary/30 font-label text-label-sm shrink-0">مضاف</span>' +
                '<span class="font-title text-title-md text-light-on-surface truncate">' + title + '</span>' +
              '</div>' +
            '</div>'
          );
        }).join('');
      }

      btnAdd.addEventListener('click', function () {
        var hidden = addForm.classList.contains('hidden');
        if (hidden) {
          addForm.classList.remove('hidden');
          occInput.focus();
        } else {
          addForm.classList.add('hidden');
        }
      });

      addForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var val = (occInput.value || '').trim();
        if (!val) return;
        var items = readCustom();
        items.push(val);
        try { localStorage.setItem(CUSTOM_KEY, JSON.stringify(items)); } catch (err) {}
        occInput.value = '';
        addForm.classList.add('hidden');
        renderCustom();
      });

      renderCustom();

      // Ahilla Year Data
      var AHILLA_DATA = {
        1448: [
          { month: 'محرم الحرام', enter: '٢٤ حزيران ٩:٤٤ صباحاً', exit: '٢٦ حزيران ٩:٤١ مساءً' },
          { month: 'صفر', enter: '٢١ تموز ٤:٣٥ مساءً', exit: '٢٤ تموز ٤:٠٧ صباحاً' },
          { month: 'ربيع الأول', enter: '١٨ آب ١٢:٤٧ صباحاً', exit: '٢٠ آب ١١:٣٠ صباحاً' },
          { month: 'ربيع الآخر', enter: '١٤ أيلول ٩:٤٥ صباحاً', exit: '١٦ أيلول ٧:٤١ مساءً' },
          { month: 'جمادى الأولى', enter: '١١ تشرين الأول ٦:٢٢ مساءً', exit: '١٤ تشرين الأول ٣:٥٩ صباحاً' },
          { month: 'جمادى الأولى', enter: '٨ تشرين الثاني ١:٤١ صباحاً', exit: '١٠ تشرين الثاني ١١:٣٦ صباحاً' },
          { month: 'جمادى الآخرة', enter: '٥ كانون الأول ٧:٣٦ صباحاً', exit: '٧ كانون الأول ٦:٠٦ مساءً' },
          { month: 'رجب', enter: '١ كانون الثاني ١:١٧ مساءً', exit: '٣ كانون الثاني ١١:٥٧ مساءً' },
          { month: 'شعبان', enter: '٢٨ كانون الثاني ٨:٢٢ مساءً', exit: '٣١ كانون الثاني ٦:١٣ صباحاً' },
          { month: 'شهر رمضان', enter: '٢٥ شباط ٥:٢٥ صباحاً', exit: '٢٧ شباط ١:٥٢ مساءً' },
          { month: 'شوال', enter: '٢٤ آذار ٣:١٩ مساءً', exit: '٢٦ آذار ١٠:٤٣ مساءً' },
          { month: 'ذو القعدة', enter: '٢١ نيسان ١٢:٢١ صباحاً', exit: '٢٣ نيسان ٧:٣٧ صباحاً' },
          { month: 'ذو الحجة', enter: '١٨ أيار ٧:٣٧ صباحاً', exit: '٢٠ أيار ٣:٢٧ مساءً' }
        ],
        1447: [
          { month: 'محرم الحرام', enter: '٥ تموز ٣:١٢ صباحاً', exit: '٧ تموز ٢:٥٥ مساءً' },
          { month: 'صفر', enter: '١ آب ١٠:٠٤ صباحاً', exit: '٣ آب ٩:٣٦ مساءً' },
          { month: 'ربيع الأول', enter: '٢٨ آب ٦:١٨ مساءً', exit: '٣١ آب ٥:٠٢ صباحاً' },
          { month: 'ربيع الآخر', enter: '٢٥ أيلول ٣:٢٠ صباحاً', exit: '٢٧ أيلول ١:١٥ مساءً' },
          { month: 'جمادى الأولى', enter: '٢٢ تشرين الأول ١٢:٠٥ مساءً', exit: '٢٤ تشرين الأول ٩:٤٠ مساءً' },
          { month: 'جمادى الآخرة', enter: '١٨ تشرين الثاني ٨:١٢ مساءً', exit: '٢١ تشرين الثاني ٥:٣٠ صباحاً' },
          { month: 'رجب', enter: '١٦ كانون الأول ٣:٤٥ صباحاً', exit: '١٨ كانون الأول ١:٢٠ مساءً' },
          { month: 'شعبان', enter: '١٢ كانون الثاني ١١:١٠ صباحاً', exit: '١٤ كانون الثاني ٨:٥٠ مساءً' },
          { month: 'شهر رمضان', enter: '٨ شباط ٧:٣٠ مساءً', exit: '١١ شباط ٤:٤٥ صباحاً' },
          { month: 'شوال', enter: '٨ آذار ٥:١٥ صباحاً', exit: '١٠ آذار ١:١٠ مساءً' },
          { month: 'ذو القعدة', enter: '٤ نيسان ٣:٤٠ مساءً', exit: '٦ نيسان ١١:٢٠ مساءً' },
          { month: 'ذو الحجة', enter: '٢ أيار ١:٥٠ صباحاً', exit: '٤ أيار ٩:٠٥ صباحاً' }
        ],
        1449: [
          { month: 'محرم الحرام', enter: '١٤ حزيران ٢:١٥ مساءً', exit: '١٦ حزيران ١٠:١٢ مساءً' },
          { month: 'صفر', enter: '١١ تموز ٩:٠٨ مساءً', exit: '١٤ تموز ٥:٤٥ صباحاً' },
          { month: 'ربيع الأول', enter: '٨ آب ٤:٢٠ صباحاً', exit: '١٠ آب ١:٥٠ مساءً' },
          { month: 'ربيع الآخر', enter: '٤ أيلول ١٢:١٠ مساءً', exit: '٦ أيلول ٩:٣٥ مساءً' },
          { month: 'جمادى الأولى', enter: '١ تشرين الأول ٨:٤٥ مساءً', exit: '٤ تشرين الأول ٥:١٠ صباحاً' },
          { month: 'جمادى الآخرة', enter: '٢٩ تشرين الأول ٥:٣٠ صباحاً', exit: '٣١ تشرين الأول ٢:١٥ مساءً' },
          { month: 'رجب', enter: '٢٥ تشرين الثاني ٢:٤٠ مساءً', exit: '٢٧ تشرين الثاني ١١:٥٥ مساءً' },
          { month: 'شعبان', enter: '٢٢ كانون الأول ١١:٢٠ مساءً', exit: '٢٥ كانون الأول ٨:٤٥ صباحاً' },
          { month: 'شهر رمضان', enter: '١٩ كانون الثاني ٨:١٥ صباحاً', exit: '٢١ كانون الثاني ٥:٣٠ مساءً' },
          { month: 'شوال', enter: '١٥ شباط ٥:٥٠ مساءً', exit: '١٨ شباط ٢:٤٠ صباحاً' },
          { month: 'ذو القعدة', enter: '١٥ آذار ٤:٠٥ صباحاً', exit: '١٧ آذار ١٢:٢٠ مساءً' },
          { month: 'ذو الحجة', enter: '١١ نيسان ٢:٣٠ مساءً', exit: '١٣ نيسان ١٠:١٥ مساءً' }
        ]
      };

      var currentYear = 1448;
      var yearLabel = document.getElementById('ahilla-year-label');
      var monthsList = document.getElementById('ahilla-months-list');

      function renderAhilla() {
        yearLabel.textContent = 'سنة ' + toAr(currentYear) + ' هـ';
        var rows = AHILLA_DATA[currentYear] || AHILLA_DATA[1448];
        monthsList.innerHTML = rows.map(function (row) {
          return (
            '<div class="py-gutter-sm flex items-center justify-between gap-gutter-md">' +
              '<span class="inline-flex items-center justify-center min-w-[96px] px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-low border border-light-secondary/30 text-light-secondary font-label text-label-sm shrink-0">' + row.month + '</span>' +
              '<div class="flex flex-col gap-0.5 flex-1 min-w-0 text-right">' +
                '<span class="font-body text-body-md text-light-on-surface tabular-nums">يدخل: ' + row.enter + '</span>' +
                '<span class="font-body text-body-md text-light-on-surface tabular-nums">يخرج: ' + row.exit + '</span>' +
                '<span class="font-label text-label-sm text-light-on-surface-variant">من كرّاس مواقيت الأهلّة</span>' +
              '</div>' +
            '</div>'
          );
        }).join('');
      }

      document.getElementById('year-prev').addEventListener('click', function () {
        if (currentYear > 1447) {
          currentYear--;
          renderAhilla();
        }
      });

      document.getElementById('year-next').addEventListener('click', function () {
        if (currentYear < 1449) {
          currentYear++;
          renderAhilla();
        }
      });

      renderAhilla();

      // Monthly Hijri Calendar Grid
      var MONTHS_CAL = [
        {
          id: 'jumada2',
          title: 'جمادى الآخرة ١٤٤٨ هـ',
          gregTitle: 'تشرين الثاني – كانون الأول ٢٠٢٦',
          startWeekday: 1, // الإثنين
          daysCount: 29,
          gregStart: 10,
          gregMonthLen: 30,
          defaultSelected: 1,
          scorpio: [25, 26, 27],
          dots: {
            3: ['sad'],
            13: ['sad', 'deeds'],
            14: ['deeds'],
            15: ['deeds'],
            20: ['occasion']
          }
        },
        {
          id: 'rajab',
          title: 'رجب ١٤٤٨ هـ',
          gregTitle: 'كانون الأول ٢٠٢٦',
          startWeekday: 3, // الأربعاء
          daysCount: 30,
          gregStart: 9,
          gregMonthLen: 31,
          defaultSelected: 1,
          scorpio: [24, 25, 26],
          dots: {
            1: ['occasion'],
            2: ['occasion'],
            3: ['sad'],
            5: ['occasion'],
            10: ['occasion'],
            11: ['occasion'],
            12: ['occasion'],
            13: ['occasion', 'deeds'],
            14: ['deeds'],
            15: ['sad', 'deeds'],
            18: ['sad'],
            24: ['occasion', 'occasion'],
            25: ['sad', 'occasion'],
            26: ['sad', 'occasion'],
            27: ['occasion'],
            28: ['occasion']
          }
        },
        {
          id: 'shaban',
          title: 'شعبان ١٤٤٨ هـ',
          gregTitle: 'كانون الثاني – شباط ٢٠٢٧',
          startWeekday: 5, // الجمعة
          daysCount: 29,
          gregStart: 8,
          gregMonthLen: 31,
          defaultSelected: 1,
          scorpio: [22, 23, 24],
          dots: {
            3: ['occasion'],
            4: ['occasion'],
            5: ['occasion'],
            11: ['occasion'],
            15: ['occasion', 'deeds']
          }
        }
      ];

      var calIdx = 1; // رجب ١٤٤٨ هـ
      var selectedDay = 1;
      var calTitleEl = document.getElementById('cal-month-title');
      var calGregEl = document.getElementById('cal-greg-subtitle');
      var calGridEl = document.getElementById('cal-days-grid');

      function dotClass(kind) {
        if (kind === 'sad') return 'bg-light-error';
        if (kind === 'deeds') return 'bg-light-primary';
        return 'bg-light-secondary';
      }

      function renderCalendar() {
        var m = MONTHS_CAL[calIdx];
        calTitleEl.textContent = m.title;
        calGregEl.textContent = m.gregTitle;

        var cells = [];
        for (var e = 0; e < m.startWeekday; e++) {
          cells.push('<div aria-hidden="true"></div>');
        }

        for (var d = 1; d <= m.daysCount; d++) {
          var weekday = (m.startWeekday + d - 1) % 7;
          var isFriday = weekday === 5;
          var isSelected = d === selectedDay;
          var isScorpio = m.scorpio.indexOf(d) !== -1;
          var gregNum = ((m.gregStart + d - 2) % m.gregMonthLen) + 1;
          var dayDots = m.dots[d] || [];

          var cellBg = isSelected
            ? 'bg-light-primary text-light-on-primary border-light-primary'
            : isScorpio
              ? 'bg-light-secondary-container/25 border-accent/60 hover:bg-light-secondary-container/40'
              : 'bg-light-surface-container-low border-light-outline-variant/60 hover:bg-light-surface-container';

          var hijriColor = isSelected
            ? 'text-light-on-primary'
            : isFriday
              ? 'text-light-primary'
              : 'text-light-on-surface';

          var gregColor = isSelected
            ? 'text-light-on-primary/80'
            : 'text-light-on-surface-variant';

          var dotsHTML = dayDots.length
            ? '<span class="absolute top-1 left-1 flex items-center gap-0.5">' +
                dayDots.map(function (k) {
                  return '<span class="w-1.5 h-1.5 rounded-full ' + (isSelected && k === 'occasion' ? 'bg-light-secondary-container' : dotClass(k)) + '"></span>';
                }).join('') +
              '</span>'
            : '';

          cells.push(
            '<button type="button" data-cal-day="' + d + '" class="relative rounded-md border py-1.5 px-0.5 flex flex-col items-center justify-center transition-colors duration-state-change ' + cellBg + '">' +
              dotsHTML +
              '<span class="font-title text-title-md leading-tight tabular-nums ' + hijriColor + '">' + toAr(d) + '</span>' +
              '<span class="font-label text-label-sm leading-none tabular-nums ' + gregColor + '">' + toAr(gregNum) + '</span>' +
            '</button>'
          );
        }

        calGridEl.innerHTML = cells.join('');

        calGridEl.querySelectorAll('[data-cal-day]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            selectedDay = parseInt(btn.getAttribute('data-cal-day'), 10);
            renderCalendar();
          });
        });
      }

      document.getElementById('cal-prev-month').addEventListener('click', function () {
        if (calIdx > 0) {
          calIdx--;
          selectedDay = MONTHS_CAL[calIdx].defaultSelected;
          renderCalendar();
        }
      });

      document.getElementById('cal-next-month').addEventListener('click', function () {
        if (calIdx < MONTHS_CAL.length - 1) {
          calIdx++;
          selectedDay = MONTHS_CAL[calIdx].defaultSelected;
          renderCalendar();
        }
      });

      renderCalendar();
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function HijriCalendar() {
  useEffect(runHijriCal, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 flex flex-col justify-between pb-12">
      <div>
        {/* Contextual Detail Header */}
        <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-light-outline-variant bg-light-surface/75 backdrop-blur-md sticky top-0 z-10">
          <a href={'#/more'} aria-label={'العودة إلى المزيد'} className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_forward
            </span>
          </a>
          <div className="flex flex-col items-center text-center min-w-0">
            <h1 className="font-headline text-headline-md text-light-on-surface truncate" data-design-text-token={'headline-md'}>
              التقويم الهجري
            </h1>
            <span className="font-label text-label-sm text-light-secondary tabular-nums truncate" data-design-text-token={'label-sm'}>
              الأربعاء ١ رجب • ٩ كانون الأول
            </span>
          </div>
          <div className="w-10 h-10 rounded bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 flex items-center justify-center text-light-primary shrink-0" aria-hidden={'true'}>
            <span className="material-symbols-outlined text-title-md">
              calendar_month
            </span>
          </div>
        </header>
        <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-xl">
          {/* Monthly Hijri Calendar Card */}
          <section aria-label={'التقويم الشهري'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-md">
            {/* Month Switcher Header */}
            <div className="flex items-center justify-between gap-gutter-sm">
              <button id={'cal-prev-month'} type={'button'} aria-label={'الشهر السابق'} className="w-10 h-10 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center hover:bg-light-primary-container transition-colors duration-state-change">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  chevron_right
                </span>
              </button>
              <div className="flex flex-col items-center text-center">
                <h2 id={'cal-month-title'} className="font-headline text-headline-md text-light-on-surface tabular-nums" data-design-text-token={'headline-md'}>
                  رجب ١٤٤٨ هـ
                </h2>
                <span id={'cal-greg-subtitle'} className="font-label text-label-sm text-light-on-surface-variant tabular-nums" data-design-text-token={'label-sm'}>
                  كانون الأول ٢٠٢٦
                </span>
              </div>
              <button id={'cal-next-month'} type={'button'} aria-label={'الشهر التالي'} className="w-10 h-10 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center hover:bg-light-primary-container transition-colors duration-state-change">
                <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                  chevron_left
                </span>
              </button>
            </div>
            {/* Weekday Headers */}
            <div className="grid grid-cols-7 gap-1.5 text-center font-label text-label-sm text-light-on-surface-variant">
              <span>
                أحد
              </span>
              <span>
                إثني
              </span>
              <span>
                ثلاث
              </span>
              <span>
                أربع
              </span>
              <span>
                خميس
              </span>
              <span>
                جمعة
              </span>
              <span>
                سبت
              </span>
            </div>
            {/* Days Grid */}
            <div id={'cal-days-grid'} className="grid grid-cols-7 gap-1.5">
              {/* Populated by JS */}
            </div>
            {/* Calendar Legend */}
            <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-col items-center gap-gutter-xs">
              <div className="flex flex-wrap items-center justify-center gap-x-gutter-lg gap-y-gutter-xs font-label text-label-sm text-light-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-light-secondary" aria-hidden={'true'}>
                  </span>
                  مناسبة
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-light-error" aria-hidden={'true'}>
                  </span>
                  مناسبة حزينة
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-light-primary" aria-hidden={'true'}>
                  </span>
                  أعمال
                </span>
              </div>
              <div className="flex items-center justify-center font-label text-label-sm text-light-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-light-secondary-container border border-accent" aria-hidden={'true'}>
                  </span>
                  القمر في العقرب
                </span>
              </div>
            </div>
          </section>
          {/* Section 1: اليوم (١ رجب) */}
          <section aria-label={'مناسبات وأعمال اليوم'} className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between px-gutter-xs">
              <h2 className="font-headline text-headline-md text-light-secondary tabular-nums" data-design-text-token={'headline-md'}>
                الأربعاء ١ رجب • ٩ كانون الأول
              </h2>
            </div>
            <div className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-t-4 border-t-light-primary rounded-lg divide-y divide-light-outline-variant overflow-hidden">
              <div className="p-gutter-md flex items-start gap-gutter-sm">
                <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm shrink-0 mt-0.5">
                  مناسبة
                </span>
                <p className="font-title text-title-md text-light-on-surface leading-snug" data-design-text-token={'title-md'}>
                  ولادة الإمام محمد الباقر (ع)، الإمام الخامس (٥٧ هـ)
                </p>
              </div>
              <a href={'#/duas'} className="p-gutter-md flex items-center justify-between gap-gutter-sm hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm shrink-0">
                    أعمال
                  </span>
                  <span className="font-title text-title-md text-light-on-surface truncate" data-design-text-token={'title-md'}>
                    الليلة ١ - رجب
                  </span>
                </div>
                <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                  chevron_left
                </span>
              </a>
              <a href={'#/duas'} className="p-gutter-md flex items-center justify-between gap-gutter-sm hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm shrink-0">
                    أعمال
                  </span>
                  <span className="font-title text-title-md text-light-on-surface truncate" data-design-text-token={'title-md'}>
                    اليوم ١ - رجب
                  </span>
                </div>
                <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                  chevron_left
                </span>
              </a>
            </div>
          </section>
          {/* Section 2: أعمال رجب العامة */}
          <section aria-label={'أعمال رجب العامة'} className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-secondary px-gutter-xs" data-design-text-token={'headline-md'}>
              أعمال رجب العامة
            </h2>
            <div id={'rajab-deeds-card'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg divide-y divide-light-outline-variant overflow-hidden">
              <a href={'#/duas'} className="p-gutter-md flex items-center justify-between gap-gutter-sm hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm shrink-0">
                    الشهر
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">
                    الأعمال العامة - رجب
                  </span>
                </div>
                <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                  chevron_left
                </span>
              </a>
              <a href={'#/duas'} className="p-gutter-md flex items-center justify-between gap-gutter-sm hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm shrink-0">
                    الشهر
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">
                    دعاء: يا من أرجوه لكل خير - رجب
                  </span>
                </div>
                <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                  chevron_left
                </span>
              </a>
              <a href={'#/duas'} className="p-gutter-md flex items-center justify-between gap-gutter-sm hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm shrink-0">
                    الشهر
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">
                    صلاة كل ليلة - رجب
                  </span>
                </div>
                <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                  chevron_left
                </span>
              </a>
              <a href={'#/duas'} className="p-gutter-md flex items-center justify-between gap-gutter-sm hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm shrink-0">
                    الشهر
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">
                    يوم الرغائب - رجب
                  </span>
                </div>
                <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                  chevron_left
                </span>
              </a>
              <a href={'#/duas'} className="p-gutter-md flex items-center justify-between gap-gutter-sm hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm shrink-0">
                    الشهر
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">
                    صلاة سلمان (رض) - رجب
                  </span>
                </div>
                <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                  chevron_left
                </span>
              </a>
              <a href={'#/duas'} className="p-gutter-md flex items-center justify-between gap-gutter-sm hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm shrink-0">
                    الشهر
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">
                    صلاة كل يوم جمعة - رجب
                  </span>
                </div>
                <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                  chevron_left
                </span>
              </a>
              <a href={'#/duas'} className="p-gutter-md flex items-center justify-between gap-gutter-sm hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm shrink-0">
                    الشهر
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">
                    زيارة الحسين (ع) النصف من رجب
                  </span>
                </div>
                <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                  chevron_left
                </span>
              </a>
              <a href={'#/duas'} className="p-gutter-md flex items-center justify-between gap-gutter-sm hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm shrink-0">
                    الشهر
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">
                    ليلة المبعث النبوي - رجب
                  </span>
                </div>
                <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                  chevron_left
                </span>
              </a>
              <a href={'#/duas'} className="p-gutter-md flex items-center justify-between gap-gutter-sm hover:bg-light-surface-container-low/75 backdrop-blur-sm transition-colors duration-state-change">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm shrink-0">
                    الشهر
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">
                    يوم المبعث - رجب
                  </span>
                </div>
                <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                  chevron_left
                </span>
              </a>
            </div>
            {/* Custom Occasions Container */}
            <div id={'custom-occasions-list'} className="hidden bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg divide-y divide-light-outline-variant overflow-hidden">
            </div>
            {/* Inline Add Occasion Form */}
            <form id={'add-occasion-form'} className="hidden bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
              <label htmlFor={'occasion-title-input'} className="font-label text-label-sm text-light-on-surface-variant">
                إضافة مناسبة أو تذكير هجري
              </label>
              <div className="flex items-center gap-gutter-sm">
                <input id={'occasion-title-input'} type={'text'} placeholder={'مثال: صيام الأيام البيض'} className="flex-1 bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20" />
                <button type={'submit'} className="bg-light-primary text-light-on-primary px-gutter-md py-gutter-sm rounded font-label text-label-lg hover:bg-light-primary-container">
                  حفظ
                </button>
              </div>
            </form>
            {/* + إضافة مناسبة */}
            <button id={'btn-add-occasion'} type={'button'} className="w-full inline-flex items-center justify-center gap-gutter-xs bg-light-surface-container-lowest/75 backdrop-blur-md text-light-primary px-gutter-lg py-gutter-md rounded-lg border border-dashed border-light-outline-variant/60 hover:bg-light-surface-container-low transition-colors duration-state-change font-title text-title-md">
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                add
              </span>
              <span>
                إضافة مناسبة
              </span>
            </button>
          </section>
          {/* Section 3: المناسبات القادمة (Collapsible Accordion) */}
          <section aria-label={'المناسبات القادمة'} className="flex flex-col gap-gutter-sm">
            <button id={'upcoming-toggle'} type={'button'} aria-expanded={'true'} aria-controls={'upcoming-panel'} className="w-full px-gutter-xs py-gutter-xs flex items-center justify-between gap-gutter-sm">
              <span className="font-headline text-headline-md text-light-secondary" data-design-text-token={'headline-md'}>
                المناسبات القادمة
              </span>
              <span id={'upcoming-chevron'} className="material-symbols-outlined text-light-on-surface-variant text-title-md transition-transform duration-state-change" aria-hidden={'true'}>
                expand_more
              </span>
            </button>
            <div id={'upcoming-panel'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg divide-y divide-light-outline-variant overflow-hidden">
              <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
                <div className="flex items-start gap-gutter-sm min-w-0">
                  <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm shrink-0 mt-0.5">
                    غداً
                  </span>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-title text-title-md text-light-on-surface leading-snug">
                      ولادة الإمام علي الهادي (ع)، الإمام العاشر (٢١٢ هـ) — على رواية
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      ٢ رجب
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                  chevron_left
                </span>
              </div>
              <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
                <div className="flex items-start gap-gutter-sm min-w-0">
                  <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm tabular-nums shrink-0 mt-0.5">
                    بعد ٢
                  </span>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-title text-title-md text-light-on-surface leading-snug">
                      شهادة الإمام علي الهادي (ع)، الإمام العاشر (٢٥٤ هـ)
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      ٣ رجب
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                  chevron_left
                </span>
              </div>
              <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
                <div className="flex items-start gap-gutter-sm min-w-0">
                  <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm tabular-nums shrink-0 mt-0.5">
                    بعد ٤
                  </span>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-title text-title-md text-light-on-surface leading-snug">
                      ولادة الإمام علي الهادي (ع)، الإمام العاشر (٢١٢ هـ) — على رواية
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      ٥ رجب
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                  chevron_left
                </span>
              </div>
              <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
                <div className="flex items-start gap-gutter-sm min-w-0">
                  <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm tabular-nums shrink-0 mt-0.5">
                    بعد ٩
                  </span>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-title text-title-md text-light-on-surface leading-snug">
                      ولادة الإمام محمد التقي الجواد (ع)، الإمام التاسع (١٩٥ هـ)
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      ١٠ رجب
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                  chevron_left
                </span>
              </div>
              <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
                <div className="flex items-start gap-gutter-sm min-w-0">
                  <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm tabular-nums shrink-0 mt-0.5">
                    بعد ١٠
                  </span>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-title text-title-md text-light-on-surface leading-snug">
                      وصول الإمام أمير المؤمنين (ع) إلى الكوفة بعد حرب الجمل (٣٦ هـ)
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      ١١ رجب
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                  chevron_left
                </span>
              </div>
              <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
                <div className="flex items-start gap-gutter-sm min-w-0">
                  <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-light-surface-variant text-light-primary font-label text-label-sm tabular-nums shrink-0 mt-0.5">
                    بعد ١١
                  </span>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-title text-title-md text-light-on-surface leading-snug">
                      دخول الإمام أمير المؤمنين (ع) الكوفة واتخاذها مقراً للخلافة (٣٦ هـ)
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      ١٢ رجب
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-light-on-surface-variant text-title-md shrink-0" aria-hidden={'true'}>
                  chevron_left
                </span>
              </div>
            </div>
          </section>
          {/* Section 4: مواقيت الأهلّة (Collapsible Accordion + Year Switcher) */}
          <section aria-label={'مواقيت الأهلّة'} className="flex flex-col gap-gutter-sm">
            <button id={'ahilla-toggle'} type={'button'} aria-expanded={'true'} aria-controls={'ahilla-panel'} className="w-full px-gutter-xs py-gutter-xs flex items-center justify-between gap-gutter-sm">
              <span className="font-headline text-headline-md text-light-secondary" data-design-text-token={'headline-md'}>
                مواقيت الأهلّة
              </span>
              <span id={'ahilla-chevron'} className="material-symbols-outlined text-light-on-surface-variant text-title-md transition-transform duration-state-change" aria-hidden={'true'}>
                expand_more
              </span>
            </button>
            <div id={'ahilla-panel'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-lg p-gutter-md flex flex-col gap-gutter-md">
              {/* Year Switcher */}
              <div className="flex items-center justify-between gap-gutter-md pb-gutter-sm border-b border-light-outline-variant">
                <button id={'year-prev'} type={'button'} aria-label={'السنة السابقة'} className="w-9 h-9 rounded bg-light-primary text-light-on-primary flex items-center justify-center hover:bg-light-primary-container transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    chevron_right
                  </span>
                </button>
                <span id={'ahilla-year-label'} className="font-headline text-headline-md text-light-on-surface tabular-nums" data-design-text-token={'headline-md'}>
                  سنة ١٤٤٨ هـ
                </span>
                <button id={'year-next'} type={'button'} aria-label={'السنة التالية'} className="w-9 h-9 rounded bg-light-primary text-light-on-primary flex items-center justify-center hover:bg-light-primary-container transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    chevron_left
                  </span>
                </button>
              </div>
              {/* Months List */}
              <div id={'ahilla-months-list'} className="flex flex-col divide-y divide-light-outline-variant">
                {/* Populated by JS */}
              </div>
              {/* Astronomical Note */}
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed pt-gutter-sm border-t border-light-outline-variant text-center" data-design-text-token={'body-md'}>
                القمر في برج العقرب بتوقيت العراق. السنوات التي صدر لها كرّاس تُعرض من الكرّاس، وغيرها محسوبة بالطريقة نفسها (البروج الاعتبارية ٢١٠°–٢٤٠°) وتطابق الكرّاس بفارق لا يتجاوز دقيقة.
              </p>
            </div>
          </section>
          {/* Hijri Adjustment Footer Note */}
          <p className="font-body text-body-md text-light-on-surface-variant text-center leading-relaxed px-gutter-sm" data-design-text-token={'body-md'}>
            التاريخ الهجري محسوب، وقد يختلف يوماً عن ثبوت الهلال في بلدك. تستطيع تعديله من
            <a href={'#/settings'} className="text-light-primary font-semibold hover:underline">
              الإعدادات ← قسم المصحف ← تعديل التاريخ الهجري
            </a>
            .
          </p>
        </main>
      </div>
    </div>
    </>
  );
}
