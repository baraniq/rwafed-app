// @ts-nocheck
// منقول حرفيًا من الستيتش: _37\code.html
// صنف <body> الأصلي: bg-light-surface text-light-on-surface font-body overflow-x-hidden
import { useEffect } from 'react';

// سكربت الستيتش لهذه الشاشة كما هو (مع مسارات التطبيق)
function runStitch() {
  var __t = [], __i = [];
  var setTimeout = function (f, t) { var id = window.setTimeout(f, t); __t.push(id); return id; };
  var setInterval = function (f, t) { var id = window.setInterval(f, t); __i.push(id); return id; };

    (function () {
      var ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
      function toArabicNum(n) {
        return Math.round(n).toLocaleString('en-US').replace(/\d/g, function (d) { return ARABIC_DIGITS[Number(d)]; });
      }

      // Tabs
      var tabButtons = document.querySelectorAll('.calc-tab-btn');
      var panels = {
        qada: document.getElementById('panel-qada'),
        inheritance: document.getElementById('panel-inheritance'),
        khums: document.getElementById('panel-khums')
      };
      tabButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var target = btn.getAttribute('data-calc-tab');
          tabButtons.forEach(function (b) {
            var active = b.getAttribute('data-calc-tab') === target;
            b.classList.toggle('bg-light-primary', active);
            b.classList.toggle('text-light-on-primary', active);
            b.classList.toggle('text-light-on-surface-variant', !active);
          });
          Object.keys(panels).forEach(function (k) {
            panels[k].classList.toggle('hidden', k !== target);
          });
        });
      });

      // 1. Qada calculator
      var prayerInputs = document.querySelectorAll('[data-prayer-input]');
      var totalEl = document.getElementById('qada-total-prayers');
      function updateQadaTotal() {
        var sum = 0;
        prayerInputs.forEach(function (inp) { sum += Math.max(0, Number(inp.value) || 0); });
        totalEl.textContent = toArabicNum(sum);
      }
      prayerInputs.forEach(function (inp) { inp.addEventListener('input', updateQadaTotal); });
      document.querySelectorAll('[data-qada-dec]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var inp = document.getElementById(btn.getAttribute('data-qada-dec'));
          if (!inp) return;
          inp.value = String(Math.max(0, (Number(inp.value) || 0) - 1));
          updateQadaTotal();
        });
      });
      var saveQadaBtn = document.getElementById('save-qada-btn');
      var saveQadaLabel = document.getElementById('save-qada-label');
      saveQadaBtn.addEventListener('click', function () {
        try {
          var data = {};
          prayerInputs.forEach(function (i) { data[i.id] = Number(i.value) || 0; });
          data.fasting = Number(document.getElementById('qada-fasting').value) || 0;
          localStorage.setItem('tarateel_qada_log', JSON.stringify(data));
        } catch (e) {}
        saveQadaLabel.textContent = 'تم حفظ سجل القضاء';
        setTimeout(function () { saveQadaLabel.textContent = 'حفظ سجل القضاء'; }, 1600);
      });

      // 2. Inheritance calculator (Jafari Tier 1 live calculation)
      var inhEstate = document.getElementById('inh-estate');
      var inhFather = document.getElementById('inh-father');
      var inhMother = document.getElementById('inh-mother');
      var inhHasSpouse = document.getElementById('inh-has-spouse');
      var inhSons = document.getElementById('inh-sons');
      var inhDaughters = document.getElementById('inh-daughters');
      var inhTotalLabel = document.getElementById('inh-total-label');
      var inhSharesList = document.getElementById('inh-shares-list');

      function updateInheritance() {
        var estate = Math.max(0, Number(inhEstate.value) || 0);
        var hasFather = inhFather.checked;
        var hasMother = inhMother.checked;
        var hasSpouse = inhHasSpouse.checked;
        var spouseType = (document.querySelector('input[name="inh-spouse-type"]:checked') || { value: 'wife' }).value;
        var sons = Math.max(0, Number(inhSons.value) || 0);
        var daughters = Math.max(0, Number(inhDaughters.value) || 0);
        var hasChildren = (sons + daughters) > 0;

        inhTotalLabel.textContent = toArabicNum(estate) + ' إجمالي';

        var rows = [];
        var remaining = estate;

        if (hasSpouse) {
          var spFrac = spouseType === 'wife' ? (hasChildren ? 1 / 8 : 1 / 4) : (hasChildren ? 1 / 4 : 1 / 2);
          var spLabel = spouseType === 'wife' ? (hasChildren ? 'الزوجة (١/٨)' : 'الزوجة (١/٤)') : (hasChildren ? 'الزوج (١/٤)' : 'الزوج (١/٢)');
          var spAmt = estate * spFrac;
          remaining -= spAmt;
          rows.push({ label: spLabel, amount: spAmt });
        }

        if (hasChildren) {
          if (hasFather) {
            var fAmt = estate * (1 / 6);
            remaining -= fAmt;
            rows.push({ label: 'الأب (السدس ١/٦)', amount: fAmt });
          }
          if (hasMother) {
            var mAmt = estate * (1 / 6);
            remaining -= mAmt;
            rows.push({ label: 'الأم (السدس ١/٦)', amount: mAmt });
          }
          var parts = sons * 2 + daughters;
          if (parts > 0 && remaining > 0) {
            if (sons > 0) rows.push({ label: 'الأبناء (' + toArabicNum(sons) + ' × ٢)', amount: remaining * ((sons * 2) / parts) });
            if (daughters > 0) rows.push({ label: 'البنات (' + toArabicNum(daughters) + ' × ١)', amount: remaining * (daughters / parts) });
          }
        } else if (hasFather || hasMother) {
          if (hasFather && hasMother) {
            var mOnly = estate * (1 / 3);
            rows.push({ label: 'الأم (الثلث ١/٣)', amount: mOnly });
            rows.push({ label: 'الأب (الباقي)', amount: Math.max(0, remaining - mOnly) });
          } else if (hasFather) {
            rows.push({ label: 'الأب (الباقي)', amount: remaining });
          } else if (hasMother) {
            rows.push({ label: 'الأم (الباقي)', amount: remaining });
          }
        } else {
          rows.push({ label: 'الطبقة الثانية/الثالثة (الباقي)', amount: remaining });
        }

        inhSharesList.innerHTML = rows.map(function (r) {
          return '<div class="px-gutter-md py-2 flex items-center justify-between"><span class="font-body text-body-md text-light-on-surface">' +
            r.label + '</span><span class="font-mono text-label-lg text-light-primary tabular-nums">' +
            toArabicNum(r.amount) + '</span></div>';
        }).join('');
      }

      [inhEstate, inhFather, inhMother, inhHasSpouse, inhSons, inhDaughters].forEach(function (el) {
        el.addEventListener('input', updateInheritance);
        el.addEventListener('change', updateInheritance);
      });
      document.querySelectorAll('input[name="inh-spouse-type"]').forEach(function (el) {
        el.addEventListener('change', updateInheritance);
      });

      // 3. Khums calculator
      var khumsCash = document.getElementById('khums-cash');
      var khumsGoods = document.getElementById('khums-goods');
      var khumsDebt = document.getElementById('khums-debt');
      var khumsNet = document.getElementById('khums-net');
      var khumsDue = document.getElementById('khums-due');
      var khumsImam = document.getElementById('khums-imam');
      var khumsSada = document.getElementById('khums-sada');

      function updateKhums() {
        var cash = Math.max(0, Number(khumsCash.value) || 0);
        var goods = Math.max(0, Number(khumsGoods.value) || 0);
        var debt = Math.max(0, Number(khumsDebt.value) || 0);
        var net = Math.max(0, cash + goods - debt);
        var due = net * 0.2;
        khumsNet.textContent = toArabicNum(net);
        khumsDue.textContent = toArabicNum(due);
        khumsImam.textContent = toArabicNum(due / 2);
        khumsSada.textContent = toArabicNum(due / 2);
      }
      [khumsCash, khumsGoods, khumsDebt].forEach(function (el) {
        el.addEventListener('input', updateKhums);
      });
    })();
  
  return function () { __t.forEach(clearTimeout); __i.forEach(clearInterval); };
}

export default function Calculators() {
  useEffect(runStitch, []);
  return (
    <>
    <div className="min-h-screen w-full max-w-md mx-auto bg-gradient-to-b from-light-surface-variant/60 via-light-surface to-light-secondary-container/20 flex flex-col justify-between pb-10">
      <div>
        {/* Contextual Detail Header */}
        <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md border-b border-light-outline-variant bg-light-surface/75 backdrop-blur-md sticky top-0 z-10">
          <a href={'#/more'} aria-label={'العودة إلى المزيد'} className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest/75 backdrop-blur-md text-light-on-surface border border-light-outline-variant/60 hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
              arrow_forward
            </span>
          </a>
          <h1 className="font-headline text-headline-md text-light-on-surface" data-design-text-token={'headline-md'}>
            الحاسبات
          </h1>
          <div className="w-10 h-10 shrink-0" aria-hidden={'true'}>
          </div>
        </header>
        <main className="px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
          {/* Segmented Calculator Tabs */}
          <nav aria-label={'أقسام الحاسبات'} className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-full p-1 grid grid-cols-3 gap-1">
            <button type={'button'} data-calc-tab={'qada'} className="calc-tab-btn py-gutter-sm px-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm flex items-center justify-center gap-1 transition-colors duration-state-change">
              <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                calculate
              </span>
              <span>
                ١ صلوات القضاء
              </span>
            </button>
            <button type={'button'} data-calc-tab={'inheritance'} className="calc-tab-btn py-gutter-sm px-gutter-xs rounded-full text-light-on-surface-variant font-label text-label-sm flex items-center justify-center gap-1 hover:bg-light-surface-container transition-colors duration-state-change">
              <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                workspace_premium
              </span>
              <span>
                ٢ المواريث
              </span>
            </button>
            <button type={'button'} data-calc-tab={'khums'} className="calc-tab-btn py-gutter-sm px-gutter-xs rounded-full text-light-on-surface-variant font-label text-label-sm flex items-center justify-center gap-1 hover:bg-light-surface-container transition-colors duration-state-change">
              <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                balance
              </span>
              <span>
                ٣ حاسبة الخمس
              </span>
            </button>
          </nav>
          {/* SECTION 1: سجل صلوات القضاء والصيام */}
          <section id={'panel-qada'} aria-label={'سجل وحاسبة قضاء الصلوات والصيام'} className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-t-4 border-t-light-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    calculate
                  </span>
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface text-balance" data-design-text-token={'headline-md'}>
                  سجل وحاسبة قضاء الصلوات والصيام
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token={'body-md'}>
                تتبع الصلوات والصيام الفائت، وسجّل ما تقضيه يومياً لنيل براءة الذمة
              </p>
            </div>
            <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
              <span className="font-title text-title-md text-light-on-surface" data-design-text-token={'title-md'}>
                مجموع الصلوات المطلوبة
              </span>
              <span id={'qada-total-prayers'} className="font-mono text-title-md text-light-primary tabular-nums" data-design-text-token={'title-md'}>
                ٣٨
              </span>
            </div>
            {/* 2-column grid of prayers + fasting */}
            <div className="grid grid-cols-2 gap-gutter-sm items-stretch">
              {/* الفجر */}
              <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md p-gutter-sm flex flex-col justify-between gap-gutter-sm h-full">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor={'qada-fajr'} className="font-title text-label-lg text-light-on-surface">
                    صلاة الفجر (الصبح)
                  </label>
                  <input id={'qada-fajr'} data-prayer-input={'fajr'} type={'number'} min={'0'} defaultValue={'2'} className="w-14 min-w-0 bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded px-2 py-1 text-center font-mono text-label-lg text-light-on-surface tabular-nums focus:border-light-primary focus:ring-light-primary" />
                </div>
                <button type={'button'} data-qada-dec={'qada-fajr'} className="w-full py-1.5 px-2 rounded bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-primary font-label text-label-sm flex items-center justify-center gap-1 hover:bg-light-surface-variant">
                  <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                    check_circle
                  </span>
                  <span>
                    قضيت الفجر (الصبح)
                  </span>
                </button>
              </div>
              {/* الظهر */}
              <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md p-gutter-sm flex flex-col justify-between gap-gutter-sm h-full">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor={'qada-dhuhr'} className="font-title text-label-lg text-light-on-surface">
                    صلاة الظهر
                  </label>
                  <input id={'qada-dhuhr'} data-prayer-input={'dhuhr'} type={'number'} min={'0'} defaultValue={'7'} className="w-14 min-w-0 bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded px-2 py-1 text-center font-mono text-label-lg text-light-on-surface tabular-nums focus:border-light-primary focus:ring-light-primary" />
                </div>
                <button type={'button'} data-qada-dec={'qada-dhuhr'} className="w-full py-1.5 px-2 rounded bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-primary font-label text-label-sm flex items-center justify-center gap-1 hover:bg-light-surface-variant">
                  <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                    check_circle
                  </span>
                  <span>
                    قضيت الظهر
                  </span>
                </button>
              </div>
              {/* العصر */}
              <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md p-gutter-sm flex flex-col justify-between gap-gutter-sm h-full">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor={'qada-asr'} className="font-title text-label-lg text-light-on-surface">
                    صلاة العصر
                  </label>
                  <input id={'qada-asr'} data-prayer-input={'asr'} type={'number'} min={'0'} defaultValue={'7'} className="w-14 min-w-0 bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded px-2 py-1 text-center font-mono text-label-lg text-light-on-surface tabular-nums focus:border-light-primary focus:ring-light-primary" />
                </div>
                <button type={'button'} data-qada-dec={'qada-asr'} className="w-full py-1.5 px-2 rounded bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-primary font-label text-label-sm flex items-center justify-center gap-1 hover:bg-light-surface-variant">
                  <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                    check_circle
                  </span>
                  <span>
                    قضيت العصر
                  </span>
                </button>
              </div>
              {/* المغرب */}
              <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md p-gutter-sm flex flex-col justify-between gap-gutter-sm h-full">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor={'qada-maghrib'} className="font-title text-label-lg text-light-on-surface">
                    صلاة المغرب
                  </label>
                  <input id={'qada-maghrib'} data-prayer-input={'maghrib'} type={'number'} min={'0'} defaultValue={'11'} className="w-14 min-w-0 bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded px-2 py-1 text-center font-mono text-label-lg text-light-on-surface tabular-nums focus:border-light-primary focus:ring-light-primary" />
                </div>
                <button type={'button'} data-qada-dec={'qada-maghrib'} className="w-full py-1.5 px-2 rounded bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-primary font-label text-label-sm flex items-center justify-center gap-1 hover:bg-light-surface-variant">
                  <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                    check_circle
                  </span>
                  <span>
                    قضيت المغرب
                  </span>
                </button>
              </div>
              {/* العشاء */}
              <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md p-gutter-sm flex flex-col justify-between gap-gutter-sm h-full">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor={'qada-isha'} className="font-title text-label-lg text-light-on-surface">
                    صلاة العشاء
                  </label>
                  <input id={'qada-isha'} data-prayer-input={'isha'} type={'number'} min={'0'} defaultValue={'11'} className="w-14 min-w-0 bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded px-2 py-1 text-center font-mono text-label-lg text-light-on-surface tabular-nums focus:border-light-primary focus:ring-light-primary" />
                </div>
                <button type={'button'} data-qada-dec={'qada-isha'} className="w-full py-1.5 px-2 rounded bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-primary font-label text-label-sm flex items-center justify-center gap-1 hover:bg-light-surface-variant">
                  <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                    check_circle
                  </span>
                  <span>
                    قضيت العشاء
                  </span>
                </button>
              </div>
              {/* صيام الأيام */}
              <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md p-gutter-sm flex flex-col justify-between gap-gutter-sm h-full">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor={'qada-fasting'} className="font-title text-label-lg text-light-secondary">
                    صيام الأيام (القضاء)
                  </label>
                  <input id={'qada-fasting'} type={'number'} min={'0'} placeholder={'الفائت'} defaultValue={'0'} className="w-14 min-w-0 bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded px-2 py-1 text-center font-mono text-label-lg text-light-on-surface tabular-nums focus:border-light-primary focus:ring-light-primary" />
                </div>
                <button type={'button'} data-qada-dec={'qada-fasting'} className="w-full py-1.5 px-2 rounded bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 text-light-secondary font-label text-label-sm flex items-center justify-center gap-1 hover:bg-light-surface-variant">
                  <span className="material-symbols-outlined text-body-md" aria-hidden={'true'}>
                    check_circle
                  </span>
                  <span>
                    قضيت صيام الأيام
                  </span>
                </button>
              </div>
            </div>
            <button id={'save-qada-btn'} type={'button'} className="w-full bg-light-primary text-light-on-primary py-gutter-sm px-gutter-md rounded-md font-label text-label-lg flex items-center justify-center gap-gutter-xs hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                check_circle
              </span>
              <span id={'save-qada-label'}>
                حفظ سجل القضاء
              </span>
            </button>
          </section>
          {/* SECTION 2: حاسبة المواريث الشرعية */}
          <section id={'panel-inheritance'} aria-label={'حاسبة المواريث الشرعية'} className="hidden bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-t-4 border-t-light-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    workspace_premium
                  </span>
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface text-balance" data-design-text-token={'headline-md'}>
                  حاسبة المواريث الشرعية (الفقه الجعفري)
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token={'body-md'}>
                حساب حصص الورثة وفق طبقات الإرث عند فقه أهل البيت (عليهم السلام)
              </p>
            </div>
            {/* قيمة التركة الصافية */}
            <div className="flex flex-col gap-1">
              <label htmlFor={'inh-estate'} className="font-title text-label-lg text-light-on-surface">
                قيمة التركة الصافية
              </label>
              <div className="flex items-center gap-gutter-sm bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md px-gutter-md py-1.5">
                <input id={'inh-estate'} type={'number'} min={'0'} defaultValue={'100000'} className="min-w-0 flex-1 bg-transparent border-0 p-0 font-mono text-title-md text-light-on-surface tabular-nums focus:ring-0" />
                <span className="font-label text-label-sm text-light-on-surface-variant shrink-0">
                  د.ع / ريال
                </span>
              </div>
            </div>
            {/* الطبقة الأولى */}
            <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md p-gutter-md flex flex-col gap-gutter-sm">
              <span className="font-title text-label-lg text-light-primary">
                الطبقة الأولى الموجودون:
              </span>
              <div className="flex flex-wrap items-center gap-gutter-md">
                <label className="inline-flex items-center gap-1.5 font-body text-body-md text-light-on-surface">
                  <input id={'inh-father'} type={'checkbox'} defaultChecked className="rounded border-light-outline text-light-primary focus:ring-light-primary" />
                  <span>
                    الأب على قيد الحياة
                  </span>
                </label>
                <label className="inline-flex items-center gap-1.5 font-body text-body-md text-light-on-surface">
                  <input id={'inh-mother'} type={'checkbox'} defaultChecked className="rounded border-light-outline text-light-primary focus:ring-light-primary" />
                  <span>
                    الأم على قيد الحياة
                  </span>
                </label>
              </div>
              <div className="border-t border-light-outline-variant pt-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
                <label className="inline-flex items-center gap-1.5 font-body text-body-md text-light-on-surface">
                  <input id={'inh-has-spouse'} type={'checkbox'} defaultChecked className="rounded border-light-outline text-light-primary focus:ring-light-primary" />
                  <span>
                    يوجد زوج / زوجة
                  </span>
                </label>
                <div className="inline-flex items-center gap-gutter-md">
                  <label className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface">
                    <input type={'radio'} name={'inh-spouse-type'} defaultValue={'wife'} defaultChecked className="border-light-outline text-light-primary focus:ring-light-primary" />
                    <span>
                      الزوجة
                    </span>
                  </label>
                  <label className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface">
                    <input type={'radio'} name={'inh-spouse-type'} defaultValue={'husband'} className="border-light-outline text-light-primary focus:ring-light-primary" />
                    <span>
                      الزوج
                    </span>
                  </label>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-gutter-sm pt-1">
                <div className="flex flex-col gap-1">
                  <label htmlFor={'inh-sons'} className="font-label text-label-sm text-light-on-surface-variant">
                    عدد الأبناء (ذكور)
                  </label>
                  <input id={'inh-sons'} type={'number'} min={'0'} defaultValue={'2'} className="w-full min-w-0 bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded px-gutter-sm py-1.5 font-mono text-label-lg text-light-on-surface tabular-nums focus:border-light-primary focus:ring-light-primary" />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor={'inh-daughters'} className="font-label text-label-sm text-light-on-surface-variant">
                    عدد البنات (إناث)
                  </label>
                  <input id={'inh-daughters'} type={'number'} min={'0'} defaultValue={'1'} className="w-full min-w-0 bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded px-gutter-sm py-1.5 font-mono text-label-lg text-light-on-surface tabular-nums focus:border-light-primary focus:ring-light-primary" />
                </div>
              </div>
              {/* الطبقتان الثانية والثالثة */}
              <details className="border-t border-light-outline-variant pt-gutter-sm">
                <summary className="cursor-pointer font-label text-label-sm text-light-secondary">
                  الطبقتان الثانية والثالثة (تُحسب فقط إذا لم يوجد أب ولا أم ولا أولاد)
                </summary>
                <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-sm">
                  <div className="flex flex-col gap-1">
                    <label className="font-label text-label-sm text-light-on-surface-variant">
                      الأشقاء ذكور
                    </label>
                    <input type={'number'} min={'0'} defaultValue={'0'} className="inh-extra w-full min-w-0 bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded px-2 py-1 font-mono text-label-sm tabular-nums" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-label text-label-sm text-light-on-surface-variant">
                      الأشقاء إناث
                    </label>
                    <input type={'number'} min={'0'} defaultValue={'0'} className="inh-extra w-full min-w-0 bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded px-2 py-1 font-mono text-label-sm tabular-nums" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-label text-label-sm text-light-on-surface-variant">
                      الإخوة للأب ذكور
                    </label>
                    <input type={'number'} min={'0'} defaultValue={'0'} className="inh-extra w-full min-w-0 bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded px-2 py-1 font-mono text-label-sm tabular-nums" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-label text-label-sm text-light-on-surface-variant">
                      الإخوة للأب إناث
                    </label>
                    <input type={'number'} min={'0'} defaultValue={'0'} className="inh-extra w-full min-w-0 bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded px-2 py-1 font-mono text-label-sm tabular-nums" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-label text-label-sm text-light-on-surface-variant">
                      الإخوة للأم
                    </label>
                    <input type={'number'} min={'0'} defaultValue={'0'} className="inh-extra w-full min-w-0 bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded px-2 py-1 font-mono text-label-sm tabular-nums" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-label text-label-sm text-light-on-surface-variant">
                      الجد لأب (٠ أو ١)
                    </label>
                    <input type={'number'} min={'0'} max={'1'} defaultValue={'0'} className="inh-extra w-full min-w-0 bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded px-2 py-1 font-mono text-label-sm tabular-nums" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-label text-label-sm text-light-on-surface-variant">
                      الجدة لأب (٠ أو ١)
                    </label>
                    <input type={'number'} min={'0'} max={'1'} defaultValue={'0'} className="inh-extra w-full min-w-0 bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded px-2 py-1 font-mono text-label-sm tabular-nums" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-label text-label-sm text-light-on-surface-variant">
                      الأعمام والعمات لأب
                    </label>
                    <input type={'number'} min={'0'} defaultValue={'0'} className="inh-extra w-full min-w-0 bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded px-2 py-1 font-mono text-label-sm tabular-nums" />
                  </div>
                </div>
              </details>
            </div>
            {/* تفصيل الحصص الشرعية */}
            <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-title text-title-md text-light-primary">
                  تفصيل الحصص الشرعية
                </span>
                <span id={'inh-total-label'} className="font-mono text-label-lg text-light-on-surface tabular-nums">
                  ١٠٠,٠٠٠ إجمالي
                </span>
              </div>
              <div id={'inh-shares-list'} className="flex flex-col divide-y divide-light-outline-variant bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded">
                <div className="px-gutter-md py-2 flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface">
                    الزوجة (١/٨)
                  </span>
                  <span className="font-mono text-label-lg text-light-primary tabular-nums">
                    ١٢,٥٠٠
                  </span>
                </div>
                <div className="px-gutter-md py-2 flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface">
                    الأب (السدس ١/٦)
                  </span>
                  <span className="font-mono text-label-lg text-light-primary tabular-nums">
                    ١٦,٦٦٧
                  </span>
                </div>
                <div className="px-gutter-md py-2 flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface">
                    الأم (السدس ١/٦)
                  </span>
                  <span className="font-mono text-label-lg text-light-primary tabular-nums">
                    ١٦,٦٦٧
                  </span>
                </div>
                <div className="px-gutter-md py-2 flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface">
                    الأبناء (٢ × ٢)
                  </span>
                  <span className="font-mono text-label-lg text-light-primary tabular-nums">
                    ٤٣,٣٣٣
                  </span>
                </div>
                <div className="px-gutter-md py-2 flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface">
                    البنات (١ × ١)
                  </span>
                  <span className="font-mono text-label-lg text-light-primary tabular-nums">
                    ١٠,٨٣٣
                  </span>
                </div>
              </div>
              <p className="font-label text-label-sm text-light-on-surface-variant text-pretty">
                تنبيه: الحساب وفق الطبقات الثلاث، والحالات المعقدة تُراجع مع مكتب المرجع الشرعي.
              </p>
            </div>
          </section>
          {/* SECTION 3: حاسبة الخمس */}
          <section id={'panel-khums'} aria-label={'حاسبة الخمس ورأس السنة الخمسية'} className="hidden bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 border-t-4 border-t-light-secondary rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-surface-variant text-light-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                    balance
                  </span>
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface text-balance" data-design-text-token={'headline-md'}>
                  حاسبة الخمس ورأس السنة الخمسية
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty" data-design-text-token={'body-md'}>
                احتساب خمس أرباح المكاسب والفوائض السنوية (٢٠٪)
              </p>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex flex-col gap-1">
                <label htmlFor={'khums-cash'} className="font-title text-label-lg text-light-on-surface">
                  ١. الأموال النقدية والمدخرات:
                </label>
                <input id={'khums-cash'} type={'number'} min={'0'} defaultValue={'5000'} className="w-full min-w-0 bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md px-gutter-md py-2 font-mono text-title-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-light-primary" />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor={'khums-goods'} className="font-title text-label-lg text-light-on-surface">
                  ٢. قيمة المؤونة والبضائع الفائضة:
                </label>
                <input id={'khums-goods'} type={'number'} min={'0'} defaultValue={'1000'} className="w-full min-w-0 bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md px-gutter-md py-2 font-mono text-title-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-light-primary" />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor={'khums-debt'} className="font-title text-label-lg text-light-on-surface">
                  ٣. ديون مؤونة واجبة السداد:
                </label>
                <input id={'khums-debt'} type={'number'} min={'0'} defaultValue={'1000'} className="w-full min-w-0 bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md px-gutter-md py-2 font-mono text-title-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-light-primary" />
              </div>
            </div>
            {/* نتيجة الحساب الخمسي */}
            <div className="bg-light-surface-container-low/75 backdrop-blur-sm border border-light-outline-variant/60 rounded-md p-gutter-md flex flex-col gap-gutter-sm">
              <span className="font-title text-title-md text-light-primary">
                نتيجة الحساب الخُمسي:
              </span>
              <div className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md px-gutter-md py-2.5 flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface">
                  صافي الفائض:
                </span>
                <span id={'khums-net'} className="font-mono text-title-md text-light-on-surface tabular-nums">
                  ٥,٠٠٠
                </span>
              </div>
              <div className="bg-light-secondary-container text-light-on-secondary-container rounded-md px-gutter-md py-3 flex items-center justify-between">
                <span className="font-title text-title-md">
                  الخمس الواجب (٢٠٪):
                </span>
                <span id={'khums-due'} className="font-mono text-headline-md tabular-nums">
                  ١,٠٠٠
                </span>
              </div>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <div className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md p-gutter-sm flex flex-col items-center text-center gap-0.5">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    سهم الإمام (عج):
                  </span>
                  <span id={'khums-imam'} className="font-mono text-title-md text-light-primary tabular-nums">
                    ٥٠٠
                  </span>
                </div>
                <div className="bg-light-surface-container-lowest/75 backdrop-blur-md border border-light-outline-variant/60 rounded-md p-gutter-sm flex flex-col items-center text-center gap-0.5">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    سهم السادة:
                  </span>
                  <span id={'khums-sada'} className="font-mono text-title-md text-light-primary tabular-nums">
                    ٥٠٠
                  </span>
                </div>
              </div>
              <p className="font-quran text-body-md text-light-on-surface-variant text-center pt-1">
                ﴿وَاعْلَمُوا أَنَّمَا غَنِمْتُم مِّن شَيْءٍ فَأَنَّ لِلَّهِ خُمُسَهُ﴾ (الأنفال: ٤١)
              </p>
            </div>
            <a href={'#/s/KhumsHistory'} className="w-full inline-flex items-center justify-center gap-gutter-xs bg-light-surface-container-low/75 backdrop-blur-sm text-light-primary border border-light-outline-variant/60 py-gutter-sm px-gutter-md rounded-md font-label text-label-lg hover:bg-light-surface-variant transition-colors duration-state-change">
              <span className="material-symbols-outlined text-title-md" aria-hidden={'true'}>
                history
              </span>
              <span>
                سجل السنوات الخمسية ورأس السنة
              </span>
            </a>
          </section>
        </main>
      </div>
    </div>
    </>
  );
}
